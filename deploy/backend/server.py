from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.responses import Response
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict
import uuid
from datetime import datetime, timezone
import base64
import hashlib
import jwt
import asyncio

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI(title="NETX API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# JWT Secret
JWT_SECRET = os.environ.get('JWT_SECRET', 'netx_secret_key_2024')
JWT_ALGORITHM = "HS256"

# Security
security = HTTPBearer(auto_error=False)

# Admin credentials
ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', 'admin@netx.com')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'NETX-Admin-2024')

# Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


# Models
class AdminLogin(BaseModel):
    email: str
    password: str

class TokenResponse(BaseModel):
    token: str
    email: str

class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessageCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    email: str = Field(..., min_length=1)
    phone: Optional[str] = Field(None, max_length=20)
    message: str = Field(..., min_length=1, max_length=2000)

class Work(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    images: List[str] = []
    date: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    translations: Dict[str, Dict[str, str]] = Field(default_factory=dict)

class WorkCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=100)
    description: str = Field(..., min_length=1, max_length=500)
    images: List[str] = Field(default=[], max_length=5)
    date: str
    source_language: str = "es"

class WorkUpdate(BaseModel):
    title: str = Field(..., min_length=1, max_length=100)
    description: str = Field(..., min_length=1, max_length=500)
    images: List[str] = Field(default=[], max_length=5)
    date: str
    source_language: str = "es"

class Service(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    images: List[str] = []
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ServiceCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=150)
    description: str = Field(..., min_length=1, max_length=2000)
    images: List[str] = Field(default=[], max_length=3)


# Helper functions
def create_token(email: str) -> str:
    payload = {
        "email": email,
        "exp": datetime.now(timezone.utc).timestamp() + 86400
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

async def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if not credentials:
        raise HTTPException(status_code=401, detail="Token requerido")
    try:
        payload = jwt.decode(credentials.credentials, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if payload.get("exp", 0) < datetime.now(timezone.utc).timestamp():
            raise HTTPException(status_code=401, detail="Token expirado")
        return payload
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Token inválido")

async def translate_text(title: str, description: str, source_lang: str = 'es'):
    return {}


# Auth endpoints
@api_router.post("/auth/login", response_model=TokenResponse)
async def login(credentials: AdminLogin):
    if credentials.email == ADMIN_EMAIL and credentials.password == ADMIN_PASSWORD:
        token = create_token(credentials.email)
        return TokenResponse(token=token, email=credentials.email)
    raise HTTPException(status_code=401, detail="Credenciales incorrectas")

@api_router.get("/auth/verify")
async def verify_auth(payload: dict = Depends(verify_token)):
    return {"valid": True, "email": payload.get("email")}


# Contact endpoints
@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(input: ContactMessageCreate):
    try:
        contact_dict = input.model_dump()
        contact_obj = ContactMessage(**contact_dict)
        doc = contact_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        await db.contact_messages.insert_one(doc)
        logger.info(f"New contact message from {input.name} ({input.email})")
        return contact_obj
    except Exception as e:
        logger.error(f"Error creating contact message: {e}")
        raise HTTPException(status_code=500, detail="Error al enviar el mensaje")


# Works endpoints
@api_router.get("/works", response_model=List[Work])
async def get_works():
    works = await db.works.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    for work in works:
        if isinstance(work.get('created_at'), str):
            work['created_at'] = datetime.fromisoformat(work['created_at'])
    return works

@api_router.post("/works", response_model=Work)
async def create_work(input: WorkCreate):
    try:
        work_dict = input.model_dump()
        if len(work_dict['images']) > 5:
            work_dict['images'] = work_dict['images'][:5]
        source_lang = work_dict.pop('source_language', 'es')
        translations = await translate_text(work_dict['title'], work_dict['description'], source_lang)
        work_dict['translations'] = translations
        work_obj = Work(**work_dict)
        doc = work_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        await db.works.insert_one(doc)
        logger.info(f"New work created: {input.title}")
        return work_obj
    except Exception as e:
        logger.error(f"Error creating work: {e}")
        raise HTTPException(status_code=500, detail="Error al crear el trabajo")

@api_router.put("/works/{work_id}", response_model=Work)
async def update_work(work_id: str, input: WorkUpdate):
    try:
        existing = await db.works.find_one({"id": work_id})
        if not existing:
            raise HTTPException(status_code=404, detail="Trabajo no encontrado")
        update_dict = input.model_dump()
        if len(update_dict['images']) > 5:
            update_dict['images'] = update_dict['images'][:5]
        source_lang = update_dict.pop('source_language', 'es')
        translations = await translate_text(update_dict['title'], update_dict['description'], source_lang)
        update_dict['translations'] = translations
        await db.works.update_one({"id": work_id}, {"$set": update_dict})
        updated = await db.works.find_one({"id": work_id}, {"_id": 0})
        if isinstance(updated.get('created_at'), str):
            updated['created_at'] = datetime.fromisoformat(updated['created_at'])
        return Work(**updated)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating work: {e}")
        raise HTTPException(status_code=500, detail="Error al actualizar")

@api_router.delete("/works/{work_id}")
async def delete_work(work_id: str):
    result = await db.works.delete_one({"id": work_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Trabajo no encontrado")
    return {"message": "Trabajo eliminado"}


# Services endpoints
@api_router.get("/services", response_model=List[Service])
async def get_services():
    services = await db.services.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    for svc in services:
        if isinstance(svc.get('created_at'), str):
            svc['created_at'] = datetime.fromisoformat(svc['created_at'])
    return services

@api_router.post("/services", response_model=Service)
async def create_service(input: ServiceCreate):
    try:
        svc_dict = input.model_dump()
        if len(svc_dict['images']) > 3:
            svc_dict['images'] = svc_dict['images'][:3]
        svc_obj = Service(**svc_dict)
        doc = svc_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        await db.services.insert_one(doc)
        logger.info(f"New service created: {input.name}")
        return svc_obj
    except Exception as e:
        logger.error(f"Error creating service: {e}")
        raise HTTPException(status_code=500, detail="Error al crear el servicio")

@api_router.delete("/services/{service_id}")
async def delete_service(service_id: str):
    result = await db.services.delete_one({"id": service_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    return {"message": "Servicio eliminado"}


# Image upload with optimization
@api_router.post("/upload-image-optimized")
async def upload_image_optimized(file: UploadFile = File(...)):
    try:
        content = await file.read()
        if len(content) > 10 * 1024 * 1024:
            raise HTTPException(status_code=400, detail="La imagen es demasiado grande (max. 10MB)")
        allowed_types = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
        if file.content_type not in allowed_types:
            raise HTTPException(status_code=400, detail="Tipo de archivo no permitido")
        from PIL import Image as PILImage
        import io
        img = PILImage.open(io.BytesIO(content))
        max_size = 800
        if img.width > max_size or img.height > max_size:
            ratio = min(max_size / img.width, max_size / img.height)
            new_size = (int(img.width * ratio), int(img.height * ratio))
            img = img.resize(new_size, PILImage.LANCZOS)
        if img.mode in ('RGBA', 'P'):
            img = img.convert('RGB')
        buffer = io.BytesIO()
        img.save(buffer, format='JPEG', quality=70, optimize=True)
        optimized = buffer.getvalue()
        base64_content = base64.b64encode(optimized).decode('utf-8')
        data_url = f"data:image/jpeg;base64,{base64_content}"
        return {"url": data_url, "size": len(optimized)}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error optimizing image: {e}")
        raise HTTPException(status_code=500, detail="Error al optimizar la imagen")

# Image upload (basic)
@api_router.post("/upload-image")
async def upload_image(file: UploadFile = File(...)):
    try:
        content = await file.read()
        if len(content) > 5 * 1024 * 1024:
            raise HTTPException(status_code=400, detail="La imagen es demasiado grande (máx. 5MB)")
        allowed_types = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
        if file.content_type not in allowed_types:
            raise HTTPException(status_code=400, detail="Tipo de archivo no permitido")
        base64_content = base64.b64encode(content).decode('utf-8')
        data_url = f"data:{file.content_type};base64,{base64_content}"
        return {"url": data_url}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error uploading image: {e}")
        raise HTTPException(status_code=500, detail="Error al subir la imagen")


# SEO: Sitemap XML endpoint
@api_router.get("/sitemap.xml")
async def sitemap():
    base_url = "https://www.nextwave-marine.com"
    languages = ["es", "en", "de", "it"]
    pages = [
        {"path": "/", "priority": "1.0", "changefreq": "weekly"},
        {"path": "/seakeeper", "priority": "0.9", "changefreq": "monthly"},
        {"path": "/dockmate", "priority": "0.9", "changefreq": "monthly"},
        {"path": "/equipo", "priority": "0.8", "changefreq": "monthly"},
        {"path": "/trabajos", "priority": "0.8", "changefreq": "monthly"},
        {"path": "/otros-servicios", "priority": "0.7", "changefreq": "monthly"},
        {"path": "/prueba-de-mar", "priority": "0.7", "changefreq": "monthly"},
    ]
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    urls = []
    for page in pages:
        xhtml_links = ""
        for lang in languages:
            xhtml_links += f'    <xhtml:link rel="alternate" hreflang="{lang}" href="{base_url}{page["path"]}?lang={lang}" />\n'
        xhtml_links += f'    <xhtml:link rel="alternate" hreflang="x-default" href="{base_url}{page["path"]}" />'
        urls.append(f"""  <url>
    <loc>{base_url}{page["path"]}</loc>
    <lastmod>{today}</lastmod>
    <changefreq>{page["changefreq"]}</changefreq>
    <priority>{page["priority"]}</priority>
{xhtml_links}
  </url>""")
    sitemap_xml = f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
{chr(10).join(urls)}
</urlset>"""
    return Response(content=sitemap_xml, media_type="application/xml")


# Include the API router
app.include_router(api_router)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["https://www.nextwave-marine.com", "https://nextwave-marine.com", "http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve static frontend files (React build)
FRONTEND_DIR = ROOT_DIR / "frontend"
if FRONTEND_DIR.exists():
    app.mount("/static", StaticFiles(directory=str(FRONTEND_DIR / "static")), name="static")
    
    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        """Serve React SPA - all non-API routes return index.html"""
        file_path = FRONTEND_DIR / full_path
        if file_path.exists() and file_path.is_file():
            content = file_path.read_bytes()
            content_type = "text/html"
            if full_path.endswith(".js"):
                content_type = "application/javascript"
            elif full_path.endswith(".css"):
                content_type = "text/css"
            elif full_path.endswith(".json"):
                content_type = "application/json"
            elif full_path.endswith(".png"):
                content_type = "image/png"
            elif full_path.endswith(".jpg") or full_path.endswith(".jpeg"):
                content_type = "image/jpeg"
            elif full_path.endswith(".mp4"):
                content_type = "video/mp4"
            elif full_path.endswith(".xml"):
                content_type = "application/xml"
            elif full_path.endswith(".txt"):
                content_type = "text/plain"
            elif full_path.endswith(".ico"):
                content_type = "image/x-icon"
            return Response(content=content, media_type=content_type)
        # SPA fallback - serve index.html for all routes
        index_html = FRONTEND_DIR / "index.html"
        return Response(content=index_html.read_bytes(), media_type="text/html")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

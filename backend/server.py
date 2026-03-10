from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import base64
import hashlib
import jwt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI(title="Mextwave Marine API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# JWT Secret
JWT_SECRET = "mextwave_marine_secret_key_2024"
JWT_ALGORITHM = "HS256"

# Security
security = HTTPBearer(auto_error=False)

# Admin credentials
ADMIN_EMAIL = "web@mextwave-marine.com"
ADMIN_PASSWORD = "26NWM-@"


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


class WorkCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1, max_length=2000)
    images: List[str] = Field(default=[], max_length=5)
    date: str


class WorkUpdate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1, max_length=2000)
    images: List[str] = Field(default=[], max_length=5)
    date: str


# Helper functions
def create_token(email: str) -> str:
    payload = {
        "email": email,
        "exp": datetime.now(timezone.utc).timestamp() + 86400  # 24 hours
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if not credentials:
        raise HTTPException(status_code=401, detail="No autorizado")
    try:
        payload = jwt.decode(credentials.credentials, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expirado")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Token inválido")


# Routes
@api_router.get("/")
async def root():
    return {"message": "Mextwave Marine API - Bienvenido"}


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
async def create_work(input: WorkCreate, payload: dict = Depends(verify_token)):
    try:
        work_dict = input.model_dump()
        if len(work_dict['images']) > 5:
            work_dict['images'] = work_dict['images'][:5]
        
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
async def update_work(work_id: str, input: WorkUpdate, payload: dict = Depends(verify_token)):
    try:
        existing = await db.works.find_one({"id": work_id})
        if not existing:
            raise HTTPException(status_code=404, detail="Trabajo no encontrado")
        
        images = input.images[:5] if len(input.images) > 5 else input.images
        
        await db.works.update_one(
            {"id": work_id},
            {"$set": {
                "title": input.title,
                "description": input.description,
                "images": images,
                "date": input.date
            }}
        )
        
        updated = await db.works.find_one({"id": work_id}, {"_id": 0})
        if isinstance(updated.get('created_at'), str):
            updated['created_at'] = datetime.fromisoformat(updated['created_at'])
        
        return updated
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating work: {e}")
        raise HTTPException(status_code=500, detail="Error al actualizar el trabajo")


@api_router.delete("/works/{work_id}")
async def delete_work(work_id: str, payload: dict = Depends(verify_token)):
    result = await db.works.delete_one({"id": work_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Trabajo no encontrado")
    return {"message": "Trabajo eliminado correctamente"}


# Image upload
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


# Include the router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

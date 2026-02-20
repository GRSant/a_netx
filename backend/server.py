from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File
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


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="PXS Comunicación API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    read: bool = False


class ContactMessageCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    email: str = Field(..., min_length=1)
    phone: Optional[str] = Field(None, max_length=20)
    message: str = Field(..., min_length=1, max_length=2000)


# Portfolio Work Model - for service portfolio items
class PortfolioWork(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    service_id: str
    title: str
    description: str
    images: List[str] = []  # URLs of images (up to 4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class PortfolioWorkCreate(BaseModel):
    service_id: str = Field(..., min_length=1)
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1, max_length=2000)
    images: List[str] = Field(default=[], max_length=4)


class Service(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    icon: str


# Routes
@api_router.get("/")
async def root():
    return {"message": "PXS Comunicación API - Bienvenido"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# Contact Form Endpoints
@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(input: ContactMessageCreate):
    """Submit a contact form message"""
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


@api_router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages():
    """Get all contact messages (admin use)"""
    messages = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    
    for msg in messages:
        if isinstance(msg['created_at'], str):
            msg['created_at'] = datetime.fromisoformat(msg['created_at'])
    
    return messages


# Portfolio Work Endpoints
@api_router.get("/portfolio-works/{service_id}", response_model=List[PortfolioWork])
async def get_portfolio_works(service_id: str):
    """Get all portfolio works for a specific service"""
    works = await db.portfolio_works.find({"service_id": service_id}, {"_id": 0}).sort("created_at", -1).to_list(50)
    
    for work in works:
        if isinstance(work.get('created_at'), str):
            work['created_at'] = datetime.fromisoformat(work['created_at'])
    
    return works


@api_router.post("/portfolio-works", response_model=PortfolioWork)
async def create_portfolio_work(input: PortfolioWorkCreate):
    """Create a new portfolio work item"""
    try:
        work_dict = input.model_dump()
        # Limit to 4 images
        if len(work_dict['images']) > 4:
            work_dict['images'] = work_dict['images'][:4]
        
        work_obj = PortfolioWork(**work_dict)
        
        doc = work_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        await db.portfolio_works.insert_one(doc)
        
        logger.info(f"New portfolio work created: {input.title} for service {input.service_id}")
        
        return work_obj
    except Exception as e:
        logger.error(f"Error creating portfolio work: {e}")
        raise HTTPException(status_code=500, detail="Error al crear el trabajo")


@api_router.delete("/portfolio-works/{work_id}")
async def delete_portfolio_work(work_id: str):
    """Delete a portfolio work item"""
    result = await db.portfolio_works.delete_one({"id": work_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Trabajo no encontrado")
    return {"message": "Trabajo eliminado correctamente"}


class PortfolioWorkUpdate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1, max_length=2000)
    images: List[str] = Field(default=[], max_length=4)


@api_router.put("/portfolio-works/{work_id}", response_model=PortfolioWork)
async def update_portfolio_work(work_id: str, input: PortfolioWorkUpdate):
    """Update an existing portfolio work item"""
    try:
        # Check if work exists
        existing = await db.portfolio_works.find_one({"id": work_id})
        if not existing:
            raise HTTPException(status_code=404, detail="Trabajo no encontrado")
        
        # Limit to 4 images
        images = input.images[:4] if len(input.images) > 4 else input.images
        
        # Update the work
        await db.portfolio_works.update_one(
            {"id": work_id},
            {"$set": {
                "title": input.title,
                "description": input.description,
                "images": images
            }}
        )
        
        # Fetch updated work
        updated = await db.portfolio_works.find_one({"id": work_id}, {"_id": 0})
        if isinstance(updated.get('created_at'), str):
            updated['created_at'] = datetime.fromisoformat(updated['created_at'])
        
        logger.info(f"Portfolio work updated: {input.title}")
        
        return updated
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating portfolio work: {e}")
        raise HTTPException(status_code=500, detail="Error al actualizar el trabajo")


@api_router.post("/upload-image")
async def upload_image(file: UploadFile = File(...)):
    """Upload an image and return base64 data URL"""
    try:
        # Read file content
        content = await file.read()
        
        # Check file size (max 5MB)
        if len(content) > 5 * 1024 * 1024:
            raise HTTPException(status_code=400, detail="La imagen es demasiado grande (máx. 5MB)")
        
        # Check file type
        allowed_types = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
        if file.content_type not in allowed_types:
            raise HTTPException(status_code=400, detail="Tipo de archivo no permitido")
        
        # Convert to base64
        base64_content = base64.b64encode(content).decode('utf-8')
        data_url = f"data:{file.content_type};base64,{base64_content}"
        
        return {"url": data_url}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error uploading image: {e}")
        raise HTTPException(status_code=500, detail="Error al subir la imagen")


// Catalog Models
class CatalogLink(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    category: str  # TEXTIL, FLAG_BANNERS, MERCHANDISING
    url: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class CatalogLinkUpdate(BaseModel):
    url: str = Field(..., min_length=1)


# Catalog Endpoints
@api_router.get("/catalogs")
async def get_catalogs():
    """Get all catalog links"""
    catalogs = await db.catalog_links.find({}, {"_id": 0}).to_list(10)
    return catalogs


@api_router.put("/catalogs/{category}")
async def update_catalog(category: str, input: CatalogLinkUpdate):
    """Update or create a catalog link"""
    try:
        existing = await db.catalog_links.find_one({"category": category})
        
        if existing:
            await db.catalog_links.update_one(
                {"category": category},
                {"$set": {"url": input.url}}
            )
        else:
            catalog = CatalogLink(category=category, url=input.url)
            doc = catalog.model_dump()
            doc['created_at'] = doc['created_at'].isoformat()
            await db.catalog_links.insert_one(doc)
        
        return {"message": "Catálogo actualizado correctamente"}
    except Exception as e:
        logger.error(f"Error updating catalog: {e}")
        raise HTTPException(status_code=500, detail="Error al actualizar el catálogo")


# Services Endpoints
@api_router.get("/services", response_model=List[Service])
async def get_services():
    """Get all services"""
    return [
        Service(id="desarrollo-web", title="Diseño y Desarrollo Web", description="Webs corporativas, e-commerce y soluciones a medida.", icon="Globe"),
        Service(id="marketing-online", title="Marketing Online", description="SEO, SEM y estrategias de crecimiento digital.", icon="BarChart"),
        Service(id="diseno-grafico", title="Diseño Gráfico", description="Identidad corporativa, branding y creatividad visual.", icon="PenTool"),
        Service(id="artes-graficas", title="Artes Gráficas", description="Impresión de alta calidad para todos los formatos.", icon="Printer"),
        Service(id="rotulacion", title="Rotulación", description="Visibilidad física para tu negocio y vehículos.", icon="Layout"),
        Service(id="merchandising", title="Merchandising", description="Regalos corporativos y uniformidad laboral.", icon="ShoppingBag"),
        Service(id="uniformidad", title="Uniformidad", description="Ropa laboral y uniformes corporativos.", icon="Shirt"),
    ]


# Include the router in the main app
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

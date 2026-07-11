from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Kumavat Aidanram API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


class Inquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    project_type: Optional[str] = None
    budget: Optional[str] = None
    message: str
    created_at: str = Field(default_factory=now_iso)


class InquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    project_type: Optional[str] = None
    budget: Optional[str] = None
    message: str


class Project(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    title: str
    category: str  # Residential | Commercial | Renovation | Civil
    location: str
    year: str
    area_sqft: int
    cover_image: str
    description: str
    scope: List[str]


class RateItem(BaseModel):
    id: str
    service: str
    category: str
    unit: str
    rate: str
    notes: Optional[str] = None


class Testimonial(BaseModel):
    id: str
    client: str
    role: str
    quote: str
    project: str


# ---------- Seed data (also served via API) ----------
SEED_PROJECTS: List[Project] = [
    Project(
        id="p-01", title="Villa Serai", category="Residential", location="Udaipur, Rajasthan",
        year="2024", area_sqft=6200,
        cover_image="https://images.unsplash.com/photo-1724582586529-62622e50c0b3",
        description="A four-bedroom private residence balancing lime plaster walls with warm teak millwork.",
        scope=["Civil Structure", "Interior Design", "Bespoke Furniture", "Landscape"],
    ),
    Project(
        id="p-02", title="Terracotta Studio", category="Commercial", location="Ahmedabad, Gujarat",
        year="2024", area_sqft=3400,
        cover_image="https://images.pexels.com/photos/13068366/pexels-photo-13068366.jpeg",
        description="A design studio expressed in exposed concrete slabs, glass partitions and hand-thrown terracotta.",
        scope=["Interior Fit-Out", "Acoustic Design", "Lighting"],
    ),
    Project(
        id="p-03", title="House of Quiet Rooms", category="Renovation", location="Jodhpur, Rajasthan",
        year="2023", area_sqft=4100,
        cover_image="https://images.unsplash.com/photo-1564078516393-cf04bd966897",
        description="A century-old haveli reimagined with restrained detailing and a cloistered central courtyard.",
        scope=["Structural Retrofit", "Restoration", "Interior Overhaul"],
    ),
    Project(
        id="p-04", title="Fold House", category="Residential", location="Jaipur, Rajasthan",
        year="2023", area_sqft=2900,
        cover_image="https://images.pexels.com/photos/3964666/pexels-photo-3964666.jpeg",
        description="A compact urban home wrapped in board-formed concrete with a folded roof profile.",
        scope=["Civil Construction", "Interior", "Custom Joinery"],
    ),
    Project(
        id="p-05", title="Karkhana Warehouse", category="Civil", location="Bhilwara, Rajasthan",
        year="2022", area_sqft=18500,
        cover_image="https://images.pexels.com/photos/37779771/pexels-photo-37779771.jpeg",
        description="A pre-engineered industrial facility with a poured concrete plinth and steel-truss roof span.",
        scope=["Site Preparation", "RCC Foundation", "PEB Structure"],
    ),
    Project(
        id="p-06", title="Room for Reading", category="Renovation", location="Mount Abu",
        year="2024", area_sqft=1200,
        cover_image="https://images.unsplash.com/photo-1724582586529-62622e50c0b3",
        description="A hillside library carved out of an existing barn; oak floors, iron mullions, north light.",
        scope=["Interior Redesign", "Joinery", "Lighting"],
    ),
]


SEED_RATES: List[RateItem] = [
    RateItem(id="r-01", service="Premium Interior Design", category="Interior",
             unit="per sq.ft", rate="₹ 2,500", notes="Turnkey with imported finishes"),
    RateItem(id="r-02", service="Standard Interior Design", category="Interior",
             unit="per sq.ft", rate="₹ 1,600", notes="Curated Indian-made materials"),
    RateItem(id="r-03", service="Modular Kitchen", category="Interior",
             unit="per running ft", rate="₹ 1,850", notes="Ply carcass, laminate finish"),
    RateItem(id="r-04", service="False Ceiling & POP", category="Interior",
             unit="per sq.ft", rate="₹ 95", notes="Gypsum board, cove lighting"),
    RateItem(id="r-05", service="RCC Civil Construction", category="Civil",
             unit="per sq.ft", rate="₹ 1,800", notes="Grey structure, ISI materials"),
    RateItem(id="r-06", service="Turnkey Villa Construction", category="Civil",
             unit="per sq.ft", rate="₹ 2,600", notes="Structure + finishes"),
    RateItem(id="r-07", service="Structural Retrofit", category="Civil",
             unit="per sq.ft", rate="₹ 850", notes="Micro-piling, jacketing"),
    RateItem(id="r-08", service="Waterproofing & Screed", category="Civil",
             unit="per sq.ft", rate="₹ 140", notes="Chemical membrane system"),
]


SEED_TESTIMONIALS: List[Testimonial] = [
    Testimonial(id="t-01", client="Ananya Rathore", role="Homeowner, Villa Serai",
                quote="They treated our home like a piece of architecture, not a checklist. Every surface has an intention.",
                project="Villa Serai"),
    Testimonial(id="t-02", client="Rohan Mehta", role="Founder, Terracotta Studio",
                quote="From RCC drawings to the last brass door pull, the team stayed obsessed with proportion and craft.",
                project="Terracotta Studio"),
    Testimonial(id="t-03", client="Meera Devi", role="Custodian, House of Quiet Rooms",
                quote="A hundred-year-old haveli was carried into this century without losing a single memory.",
                project="House of Quiet Rooms"),
]


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"studio": "Kumavat Aidanram", "status": "ok"}


@api_router.get("/projects", response_model=List[Project])
async def list_projects(category: Optional[str] = None):
    if category and category.lower() != "all":
        return [p for p in SEED_PROJECTS if p.category.lower() == category.lower()]
    return SEED_PROJECTS


@api_router.get("/projects/{project_id}", response_model=Project)
async def get_project(project_id: str):
    for p in SEED_PROJECTS:
        if p.id == project_id:
            return p
    raise HTTPException(status_code=404, detail="Project not found")


@api_router.get("/rates", response_model=List[RateItem])
async def list_rates():
    return SEED_RATES


@api_router.get("/testimonials", response_model=List[Testimonial])
async def list_testimonials():
    return SEED_TESTIMONIALS


@api_router.post("/inquiries", response_model=Inquiry)
async def create_inquiry(body: InquiryCreate):
    inquiry = Inquiry(**body.model_dump())
    await db.inquiries.insert_one(inquiry.model_dump())
    return inquiry


@api_router.get("/inquiries", response_model=List[Inquiry])
async def list_inquiries():
    docs = await db.inquiries.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return docs


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO,
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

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

app = FastAPI(title="Kumavat Aidanram Interiors API")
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
    client: str
    category: str  # Corporate | Retail | Residential | Hospitality | Civil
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


# ---------- Seed data (drawn from the company work profile) ----------
SEED_PROJECTS: List[Project] = [
    Project(
        id="p-01", title="Tagros Corporate HQ", client="Tagros Chemicals India Pvt Ltd",
        category="Corporate", location="Mumbai, Maharashtra",
        year="2024", area_sqft=18500,
        cover_image="https://images.pexels.com/photos/13068366/pexels-photo-13068366.jpeg",
        description="Turnkey fit-out for a corporate headquarters — reception, workstations, cabins and a 40-seat boardroom.",
        scope=["Interior Fit-Out", "Ceiling & Lighting", "Custom Millwork", "Electrical"],
    ),
    Project(
        id="p-02", title="Jacobs Engineering Office", client="Jacobs",
        category="Corporate", location="Mumbai, Maharashtra",
        year="2024", area_sqft=12200,
        cover_image="https://images.pexels.com/photos/3964666/pexels-photo-3964666.jpeg",
        description="Engineering-grade office interior with glass partitions, acoustic ceilings and precision electricals.",
        scope=["Interior", "Partitions", "Flooring", "Electrical"],
    ),
    Project(
        id="p-03", title="BNP Paribas Reception", client="BNP Paribas",
        category="Corporate", location="Mumbai, Maharashtra",
        year="2023", area_sqft=3800,
        cover_image="https://images.unsplash.com/photo-1724582586529-62622e50c0b3",
        description="Bespoke reception with a floor-to-ceiling green wall, brass detailing and stone flooring.",
        scope=["Interior Design", "Wall Cladding", "Tiles & Flooring", "Lighting"],
    ),
    Project(
        id="p-04", title="Apotex Pharma Office", client="Apotex",
        category="Corporate", location="Mumbai, Maharashtra",
        year="2023", area_sqft=9400,
        cover_image="https://images.pexels.com/photos/37779771/pexels-photo-37779771.jpeg",
        description="Cleanroom-adjacent office with a signature branded reception and modular workstations.",
        scope=["Fit-Out", "Painting", "Electrical", "Furniture"],
    ),
    Project(
        id="p-05", title="Nike Retail Mumbai", client="Nike Mumbai",
        category="Retail", location="Bandra, Mumbai",
        year="2023", area_sqft=2600,
        cover_image="https://images.unsplash.com/photo-1564078516393-cf04bd966897",
        description="Backlit branding wall, custom retail fixtures and sports-court inspired flooring for a flagship store.",
        scope=["Retail Interior", "Custom Fixtures", "Backlit Branding", "Flooring"],
    ),
    Project(
        id="p-06", title="GEP Reception & Cafeteria", client="GEP Worldwide",
        category="Corporate", location="Airoli, Navi Mumbai",
        year="2022", area_sqft=6800,
        cover_image="https://images.pexels.com/photos/13068366/pexels-photo-13068366.jpeg",
        description="Reception, breakout and cafeteria zones with checkered flooring and a colorful geometric ceiling.",
        scope=["Interior", "Tiles", "Ceiling Design", "Painting"],
    ),
    Project(
        id="p-07", title="SCOR Reinsurance Office", client="SCOR — The Art & Science of Risk",
        category="Corporate", location="Andheri, Mumbai",
        year="2022", area_sqft=5400,
        cover_image="https://images.pexels.com/photos/3964666/pexels-photo-3964666.jpeg",
        description="Blue glass feature wall with etched branding, timber slats and calibrated task lighting.",
        scope=["Interior", "Glass Work", "Wall Cladding", "Electrical"],
    ),
    Project(
        id="p-08", title="Private Residence — Powai", client="Kumbhawat Family",
        category="Residential", location="Powai, Mumbai",
        year="2024", area_sqft=2400,
        cover_image="https://images.unsplash.com/photo-1724582586529-62622e50c0b3",
        description="A four-bedroom family home with modular kitchen, false ceilings and full electrical & painting.",
        scope=["Interior", "Modular Kitchen", "Painting", "Electrical", "Tiles"],
    ),
]


SEED_RATES: List[RateItem] = [
    # Interior Design
    RateItem(id="r-01", service="Premium Interior Design", category="Interior",
             unit="per sq.ft", rate="₹ 2,500", notes="Turnkey with imported finishes"),
    RateItem(id="r-02", service="Standard Interior Design", category="Interior",
             unit="per sq.ft", rate="₹ 1,600", notes="Curated Indian-made materials"),
    RateItem(id="r-03", service="Modular Kitchen", category="Interior",
             unit="per running ft", rate="₹ 1,850", notes="Ply carcass, laminate finish"),
    RateItem(id="r-04", service="False Ceiling & POP", category="Interior",
             unit="per sq.ft", rate="₹ 95", notes="Gypsum board, cove lighting"),
    # Painting
    RateItem(id="r-05", service="Interior Painting (Emulsion)", category="Painting",
             unit="per sq.ft", rate="₹ 22", notes="Asian / Berger premium, two coats"),
    RateItem(id="r-06", service="Exterior Weatherproof Painting", category="Painting",
             unit="per sq.ft", rate="₹ 30", notes="Apex Ultima grade, 5-yr warranty"),
    RateItem(id="r-07", service="Texture / Royale Play Finish", category="Painting",
             unit="per sq.ft", rate="₹ 85", notes="Custom textures, hand-applied"),
    # Electrical
    RateItem(id="r-08", service="Electrical Wiring (Point-basis)", category="Electrical",
             unit="per point", rate="₹ 950", notes="Havells / Anchor, concealed"),
    RateItem(id="r-09", service="Full Home Rewiring", category="Electrical",
             unit="per sq.ft", rate="₹ 140", notes="ISI cables, MCB panel included"),
    RateItem(id="r-10", service="Designer Lighting Setup", category="Electrical",
             unit="per point", rate="₹ 1,650", notes="Fixtures + drivers + dimmers"),
    # Tiles & Flooring
    RateItem(id="r-11", service="Vitrified Tile Flooring", category="Flooring",
             unit="per sq.ft", rate="₹ 110", notes="Laying only; tile extra"),
    RateItem(id="r-12", service="Italian Marble Flooring", category="Flooring",
             unit="per sq.ft", rate="₹ 280", notes="Statuario / Botticino grade"),
    RateItem(id="r-13", service="Wooden Laminate Flooring", category="Flooring",
             unit="per sq.ft", rate="₹ 145", notes="8mm AC4, click-lock"),
    RateItem(id="r-14", service="Anti-skid Bathroom Tiling", category="Flooring",
             unit="per sq.ft", rate="₹ 95", notes="Grouted, sealed"),
    # Civil
    RateItem(id="r-15", service="RCC Civil Construction", category="Civil",
             unit="per sq.ft", rate="₹ 1,800", notes="Grey structure, ISI materials"),
    RateItem(id="r-16", service="Waterproofing & Screed", category="Civil",
             unit="per sq.ft", rate="₹ 140", notes="Chemical membrane system"),
]


SEED_TESTIMONIALS: List[Testimonial] = [
    Testimonial(id="t-01", client="Project Manager", role="Tagros Chemicals India Pvt Ltd",
                quote="Delivered a 40-seat boardroom and full HQ fit-out on time, on scope, and on budget. Their team left the site tidier than they found it.",
                project="Tagros Corporate HQ"),
    Testimonial(id="t-02", client="Facility Head", role="BNP Paribas",
                quote="From the green reception wall to the last brass door pull — every finish carried intention. A truly senior craftspeople.",
                project="BNP Paribas Reception"),
    Testimonial(id="t-03", client="Store Design Lead", role="Nike Mumbai",
                quote="Backlit branding, custom fixtures and a court-style floor — installed store-open ready. Zero snag-list at handover.",
                project="Nike Retail Mumbai"),
    Testimonial(id="t-04", client="Admin & Operations", role="Apotex",
                quote="Pharma offices require discipline. Kamlesh and his team ran a site as clean and organised as our own manufacturing floors.",
                project="Apotex Pharma Office"),
    Testimonial(id="t-05", client="Homeowner", role="Private Residence, Powai",
                quote="Painting, tiles, modular kitchen, electricals — one team, one point of contact, one honest quote. Highly recommended.",
                project="Private Residence — Powai"),
]


CLIENT_LOGOS = [
    "Tagros Chemicals", "Jacobs", "BNP Paribas", "APOTEX", "Nike Mumbai",
    "GEP Worldwide", "SCOR", "Pfizer India", "UTI Multi-Fund",
    "Dee Arch Design", "Camps India",
]


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"studio": "Kumavat Aidanram Interiors", "status": "ok"}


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


@api_router.get("/clients")
async def list_clients():
    return {"clients": CLIENT_LOGOS}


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

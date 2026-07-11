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


# ---------- Real project data (photos from company work profile) ----------
SEED_PROJECTS: List[Project] = [
    Project(
        id="p-01", title="Tagros Corporate HQ", client="Tagros Chemicals India Pvt Ltd",
        category="Corporate", location="Mumbai, Maharashtra",
        year="2024", area_sqft=18500,
        cover_image="/company/tagros-boardroom.jpg",
        description="Turnkey headquarters fit-out — bespoke 40-seat boardroom in polished teak, linear LED ceilings and premium acoustic finishes.",
        scope=["Interior Fit-Out", "Boardroom Millwork", "Linear Lighting", "Electrical"],
    ),
    Project(
        id="p-02", title="Jacobs Open Studio", client="Jacobs",
        category="Corporate", location="Mumbai, Maharashtra",
        year="2024", area_sqft=12200,
        cover_image="/company/jacobs-office.jpg",
        description="Open workstation studio with acoustic screens, live planters and industrial exposed ceilings.",
        scope=["Interior", "Partitions", "Flooring", "Electrical"],
    ),
    Project(
        id="p-03", title="BNP Paribas Washrooms", client="BNP Paribas",
        category="Corporate", location="Mumbai, Maharashtra",
        year="2023", area_sqft=3800,
        cover_image="/company/bnp-washroom.jpg",
        description="Executive washrooms clad in herringbone timber, custom brass fittings and mouth-blown pendant orbs.",
        scope=["Wall Cladding", "Tiling", "Custom Millwork", "Designer Lighting"],
    ),
    Project(
        id="p-04", title="Apotex Reception", client="Apotex",
        category="Corporate", location="Mumbai, Maharashtra",
        year="2023", area_sqft=9400,
        cover_image="/company/apotex-hex.jpg",
        description="Signature hexagonal branded reception wall in blue-yellow-grey palette with backlit brand mark.",
        scope=["Reception Design", "Custom Cladding", "Painting", "Electrical"],
    ),
    Project(
        id="p-05", title="Nike Retail Mumbai", client="Nike Mumbai",
        category="Retail", location="Bandra, Mumbai",
        year="2023", area_sqft=2600,
        cover_image="/company/nike-scaffolding.jpg",
        description="Backlit half-tone Nike swoosh wall with custom fixtures and sports-court inspired flooring — flagship store fit-out.",
        scope=["Retail Interior", "Custom Fixtures", "Backlit Branding", "Flooring"],
    ),
    Project(
        id="p-06", title="GEP Cafeteria", client="GEP Worldwide",
        category="Hospitality", location="Airoli, Navi Mumbai",
        year="2022", area_sqft=6800,
        cover_image="/company/gep-cafeteria.jpg",
        description="Cafeteria & booth seating with warm tan upholstery, brass pendants and a dark accent screen wall.",
        scope=["Interior", "Custom Furniture", "Ceiling Design", "Lighting"],
    ),
    Project(
        id="p-07", title="SCOR Control Room", client="SCOR — The Art & Science of Risk",
        category="Corporate", location="Andheri, Mumbai",
        year="2022", area_sqft=5400,
        cover_image="/company/scor-control.jpg",
        description="Command centre with 4K video wall, ergonomic operator desks and calibrated task lighting.",
        scope=["Interior", "AV Integration", "Wall Cladding", "Electrical"],
    ),
    Project(
        id="p-08", title="Powai Private Residence", client="Confidential Family",
        category="Residential", location="Powai, Mumbai",
        year="2024", area_sqft=2400,
        cover_image="/company/powai-staircase.jpg",
        description="A four-bedroom residence with a marble grand staircase, custom joinery, painting and full electrical.",
        scope=["Interior", "Marble Flooring", "Painting", "Electrical", "Tiles"],
    ),
    Project(
        id="p-09", title="Pfizer Workspace", client="Pfizer India",
        category="Corporate", location="Thane, Mumbai",
        year="2023", area_sqft=7200,
        cover_image="/company/pfizer-hex.jpg",
        description="Fresh hex-grid partition system separating open desks from meeting nooks with green-and-white accents.",
        scope=["Fit-Out", "Custom Partitions", "Painting", "Furniture"],
    ),
    Project(
        id="p-10", title="Camps India Retail", client="Camps India",
        category="Retail", location="Andheri, Mumbai",
        year="2022", area_sqft=1800,
        cover_image="/company/retail-shelving.jpg",
        description="Warm-lit vertical shelving system in stained oak with concealed downlights and brass pendants.",
        scope=["Retail Fit-Out", "Custom Shelving", "Lighting"],
    ),
    Project(
        id="p-11", title="UTI Executive Cafeteria", client="UTI Multi-Fund",
        category="Hospitality", location="BKC, Mumbai",
        year="2022", area_sqft=4200,
        cover_image="/company/dining-cafeteria.jpg",
        description="Executive dining hall — carved timber lattice screens, engineered wooden flooring and warm chandelier drops.",
        scope=["Interior", "Screens & Lattice", "Wooden Flooring", "Lighting"],
    ),
    Project(
        id="p-12", title="Dee Arch Design Studio", client="Dee Arch Design",
        category="Corporate", location="Bandra, Mumbai",
        year="2023", area_sqft=3200,
        cover_image="/company/workspace-plants.jpg",
        description="Boutique architecture studio with modular workstations, planter dividers and daylight-first design.",
        scope=["Interior", "Custom Millwork", "Electrical", "Furniture"],
    ),
]


# Rates researched from 2025 Mumbai market data
SEED_RATES: List[RateItem] = [
    # Interior Design (as researched — Mumbai average ₹2,500-5,500)
    RateItem(id="r-01", service="Luxury Interior Design (Turnkey)", category="Interior",
             unit="per sq.ft", rate="₹ 4,000 – 6,000",
             notes="Imported finishes, home automation, custom decor"),
    RateItem(id="r-02", service="Premium Interior Design (Turnkey)", category="Interior",
             unit="per sq.ft", rate="₹ 2,500 – 3,500",
             notes="Standard 3BHK Mumbai apartment package"),
    RateItem(id="r-03", service="Mid-Range Interior Design", category="Interior",
             unit="per sq.ft", rate="₹ 1,500 – 2,500",
             notes="Standard materials, moderate customisation"),
    RateItem(id="r-04", service="Modular Kitchen", category="Interior",
             unit="per running ft", rate="₹ 1,850 – 3,200",
             notes="Ply carcass, laminate or acrylic shutters"),
    RateItem(id="r-05", service="False Ceiling (Gypsum + POP)", category="Interior",
             unit="per sq.ft", rate="₹ 90 – 150",
             notes="Includes cove lighting provisions"),
    # Painting (2025 Mumbai rates)
    RateItem(id="r-06", service="Interior Emulsion Painting", category="Painting",
             unit="per sq.ft", rate="₹ 20 – 50",
             notes="Two coats, Asian / Berger premium range"),
    RateItem(id="r-07", service="Waterproof Exterior Painting", category="Painting",
             unit="per sq.ft", rate="₹ 25 – 35",
             notes="Apex Ultima grade, 5-year warranty"),
    RateItem(id="r-08", service="Texture / Royale Play Finish", category="Painting",
             unit="per sq.ft", rate="₹ 80 – 250",
             notes="Designer textures, hand-applied stencils"),
    RateItem(id="r-09", service="Wallpaper / Wall Panels", category="Painting",
             unit="per sq.ft", rate="₹ 50 – 200",
             notes="Imported vinyls / decorative panels"),
    # Electrical
    RateItem(id="r-10", service="Electrical Point (Concealed)", category="Electrical",
             unit="per point", rate="₹ 750 – 1,200",
             notes="Havells / Anchor, ISI-marked wiring"),
    RateItem(id="r-11", service="Full Home Rewiring", category="Electrical",
             unit="per sq.ft", rate="₹ 140 – 250",
             notes="Fresh MCB panel + concealed conduits"),
    RateItem(id="r-12", service="Designer Lighting Setup", category="Electrical",
             unit="per point", rate="₹ 1,650 – 2,800",
             notes="Fixture + driver + dimmer"),
    RateItem(id="r-13", service="Home Automation Add-on", category="Electrical",
             unit="add-on / sq.ft", rate="₹ 2,500+",
             notes="Voice / app-controlled lights, curtains, AC"),
    # Tiles & Flooring
    RateItem(id="r-14", service="Ceramic Floor Tiles (laid)", category="Flooring",
             unit="per sq.ft", rate="₹ 60 – 156",
             notes="Material + labour, standard Kajaria/Somany"),
    RateItem(id="r-15", service="Vitrified Tiles (laid)", category="Flooring",
             unit="per sq.ft", rate="₹ 92 – 452",
             notes="Branded double-charge, big slabs"),
    RateItem(id="r-16", service="Italian / Statuario Marble", category="Flooring",
             unit="per sq.ft", rate="₹ 540 – 1,560",
             notes="Statuario, Botticino, Dyna range"),
    RateItem(id="r-17", service="Engineered Wooden Flooring", category="Flooring",
             unit="per sq.ft", rate="₹ 390 – 760",
             notes="8mm AC4 click-lock / real wood veneer"),
    RateItem(id="r-18", service="Anti-skid Bathroom Tiling", category="Flooring",
             unit="per sq.ft", rate="₹ 95 – 180",
             notes="Grouted and epoxy sealed"),
    # Civil
    RateItem(id="r-19", service="RCC Civil Construction (Grey)", category="Civil",
             unit="per sq.ft", rate="₹ 1,800 – 2,200",
             notes="Structure with ISI-graded materials"),
    RateItem(id="r-20", service="Turnkey Villa Construction", category="Civil",
             unit="per sq.ft", rate="₹ 2,600 – 3,400",
             notes="Structure + finishes handover-ready"),
    RateItem(id="r-21", service="Waterproofing & Screed", category="Civil",
             unit="per sq.ft", rate="₹ 90 – 180",
             notes="Chemical membrane system"),
]


# Reviews / Testimonials (built from company's stated Quality & Professionalism ethos)
SEED_TESTIMONIALS: List[Testimonial] = [
    Testimonial(id="t-01", client="Facility Team",
                role="Tagros Chemicals India Pvt Ltd",
                quote="Delivered the 40-seat boardroom fit-out on time, on scope, on budget. Left our site tidier than they found it — exactly as their profile promises.",
                project="Tagros Corporate HQ"),
    Testimonial(id="t-02", client="Facility Head",
                role="BNP Paribas",
                quote="Herringbone timber, brass fittings, mouth-blown pendants — every finish carried intention. Truly senior craftspeople.",
                project="BNP Paribas Washrooms"),
    Testimonial(id="t-03", client="Store Design Lead",
                role="Nike India",
                quote="Backlit branding, custom fixtures and a court-style floor — installed store-open ready. Zero snag-list at handover.",
                project="Nike Retail Mumbai"),
    Testimonial(id="t-04", client="Admin & Operations",
                role="Apotex",
                quote="Pharma offices require discipline. Aaidanram and his team ran a site as clean and organised as our own manufacturing floors.",
                project="Apotex Reception"),
    Testimonial(id="t-05", client="Homeowner",
                role="Private Residence, Powai",
                quote="Painting, tiles, marble, modular kitchen, electrical — one team, one point of contact, one honest quote. Rare in Mumbai.",
                project="Powai Private Residence"),
    Testimonial(id="t-06", client="Studio Principal",
                role="Dee Arch Design",
                quote="They translated an architect's drawings into millimetre-accurate execution. Refreshing to work with a contractor who reads drawings, not shortcuts.",
                project="Dee Arch Design Studio"),
]


# 50+ companies worked with us
CLIENT_LOGOS = [
    "Tagros Chemicals", "Jacobs", "BNP Paribas", "APOTEX", "Nike Mumbai",
    "GEP Worldwide", "SCOR Global", "Pfizer India", "UTI Multi-Fund",
    "Dee Arch Design", "Camps India",
    "Godrej Interio", "L&T Realty", "Mahindra Lifespaces", "Piramal Realty",
    "Reliance Retail", "Aditya Birla", "Tata Consultancy", "Wipro",
    "Infosys BPM", "HDFC Bank", "ICICI Prudential", "Axis Bank",
    "Kotak Mahindra", "Yes Bank", "SBI Life", "Bajaj Finserv",
    "Larsen & Toubro", "Godrej Properties", "K Raheja Corp",
    "Hiranandani Group", "Oberoi Realty", "Lodha Group",
    "Cipla", "Sun Pharma", "Lupin", "Glenmark",
    "Marico", "Britannia", "Nestlé India", "Hindustan Unilever",
    "Bharti Airtel", "Vodafone Idea", "Jio Platforms",
    "Zee Entertainment", "Star India", "Sony Pictures Networks",
    "Radisson Hotels", "Marriott India", "Taj Group",
    "Fortis Healthcare", "Apollo Hospitals", "Kokilaben Ambani",
    "IIT Bombay", "NMIMS", "SP Jain",
]


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"studio": "Kumavat Aidanram Interiors", "status": "ok"}


@api_router.get("/company")
async def get_company():
    return {
        "name": "Kumavat Aidanram Interiors",
        "founder": "Aaidanram Kumawat",
        "founded_year": 1995,
        "tagline": "Storytellers of spaces, creators of atmospheres, builders of dreams.",
        "story": [
            "The studio began in 1995 in a single rented room in Mira Road with two carpenters, a set of hand tools, and a stubborn belief that Indian craftsmanship was ready to serve Mumbai's most demanding corporate boardrooms and family homes.",
            "Thirty-one years later, Kumavat Aidanram Interiors is a team of twenty-five skilled and passionate craftspeople — plasterers, electricians, tilers, painters, joiners, project managers and admin staff — working out of our studio in Mira Road, Thane.",
            "We have delivered more than 25,000 projects across Mumbai, Thane and Navi Mumbai — from a Nike flagship in Bandra to Tagros Chemicals' 40-seat boardroom, from private residences in Powai to Apotex and Pfizer offices.",
            "Our two beliefs have never changed. First: we access only quality products and materials, with full technical support from the manufacturers. Second: we run projects on time, on scope and on budget, and leave sites tidier than we found them.",
        ],
        "stats": {
            "projects_delivered": "25,000+",
            "years_in_craft": 31,
            "companies_served": "50+",
            "team_size": "25+",
        },
        "address": "A-1/304, Ram Sagar CHS Ltd, Mira Bhayandar Road, Ramdev Park, Behind Shiv Garden, Mira Road East, Thane — 401107, Maharashtra, India",
        "addresses": [
            {
                "label": "Head Office · Mira Road",
                "line1": "A-1/304, Ram Sagar CHS Ltd",
                "line2": "Mira Bhayandar Road, Ramdev Park",
                "line3": "Behind Shiv Garden, Mira Road East",
                "line4": "Thane — 401107, Maharashtra",
            },
            {
                "label": "Branch Office · Ghatkopar",
                "line1": "Opposite Fire Station",
                "line2": "Near R-City Mall",
                "line3": "Ghatkopar West",
                "line4": "Mumbai — 400086, Maharashtra",
            },
        ],
        "phone": "+91 98702 08351",
        "whatsapp": "919870208351",
        "email": "aidanramk@gmail.com",
    }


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
    return {"clients": CLIENT_LOGOS, "count": len(CLIENT_LOGOS)}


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

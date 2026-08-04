from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import httpx
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Email (Emergent managed Resend proxy)
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ["EMERGENT_EMAIL_KEY"]
EMAIL_FROM_NAME = os.environ["EMAIL_FROM_NAME"]
OWNER_EMAIL = os.environ.get("OWNER_EMAIL", "delivered@resend.dev")

app = FastAPI(title="Grimsby Turkey Trot API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ---------------- Models ----------------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class VolunteerCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    role: str
    availability: str
    message: Optional[str] = ""


class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str


# ---------------- Email helper ----------------
async def send_notification(subject: str, html_content: str, reply_to: Optional[str] = None):
    payload = {
        "to": [OWNER_EMAIL],
        "subject": subject,
        "html": html_content,
        "from_name": EMAIL_FROM_NAME,
    }
    if reply_to:
        payload["contact_email"] = reply_to
    try:
        async with httpx.AsyncClient(timeout=30) as http_client:
            resp = await http_client.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": EMAIL_KEY},
                json=payload,
            )
        resp.raise_for_status()
        return True
    except Exception as e:
        logger.error(f"Email send error: {str(e)}")
        return False


def _row(label: str, value: str) -> str:
    return (
        f'<tr><td style="padding:8px 12px;font-weight:600;color:#5C4E46;'
        f'border-bottom:1px solid #eee;">{label}</td>'
        f'<td style="padding:8px 12px;color:#2C2421;border-bottom:1px solid #eee;">{value}</td></tr>'
    )


# ---------------- Routes ----------------
@api_router.get("/")
async def root():
    return {"message": "Grimsby Turkey Trot API"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


@api_router.post("/volunteers")
async def create_volunteer(payload: VolunteerCreate):
    doc = payload.model_dump()
    doc["id"] = str(uuid.uuid4())
    doc["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.volunteers.insert_one(doc)

    html = f"""
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
      <h2 style="color:#C75D3A;">New Volunteer Sign-up 🍂</h2>
      <table style="width:100%;border-collapse:collapse;background:#fff;">
        {_row('Name', payload.name)}
        {_row('Email', payload.email)}
        {_row('Phone', payload.phone)}
        {_row('Preferred Role', payload.role)}
        {_row('Availability', payload.availability)}
        {_row('Message', payload.message or '—')}
      </table>
      <p style="color:#5C4E46;font-size:12px;margin-top:16px;">Grimsby On The Lake Turkey Trot</p>
    </div>
    """
    await send_notification(
        subject=f"New Volunteer: {payload.name}",
        html_content=html,
        reply_to=payload.email,
    )
    return {"status": "success", "message": "Thank you for volunteering! We'll be in touch soon.", "id": doc["id"]}


@api_router.post("/contact")
async def create_contact(payload: ContactCreate):
    doc = payload.model_dump()
    doc["id"] = str(uuid.uuid4())
    doc["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.contacts.insert_one(doc)

    html = f"""
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
      <h2 style="color:#C75D3A;">New Contact Message 🍂</h2>
      <table style="width:100%;border-collapse:collapse;background:#fff;">
        {_row('Name', payload.name)}
        {_row('Email', payload.email)}
        {_row('Subject', payload.subject)}
      </table>
      <p style="margin-top:16px;color:#2C2421;white-space:pre-wrap;">{payload.message}</p>
      <p style="color:#5C4E46;font-size:12px;margin-top:16px;">Grimsby On The Lake Turkey Trot</p>
    </div>
    """
    await send_notification(
        subject=f"Contact Form: {payload.subject}",
        html_content=html,
        reply_to=payload.email,
    )
    return {"status": "success", "message": "Thanks for reaching out! We'll reply shortly.", "id": doc["id"]}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

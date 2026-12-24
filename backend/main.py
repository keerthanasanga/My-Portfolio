
import os

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

load_dotenv()

app = FastAPI(title="Keerthana Portfolio API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "https://my-portfolio-eight-pink-74.vercel.app"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ContactMessage(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    subject: str = Field(min_length=3, max_length=150)
    message: str = Field(min_length=10, max_length=3000)


@app.get("/")
def home():
    return {"message": "Portfolio API is running"}


@app.post("/api/contact")
async def send_contact_message(data: ContactMessage):

    api_key = os.getenv("RESEND_API_KEY")
    contact_email = os.getenv("CONTACT_EMAIL")

    if not api_key or not contact_email:
        raise HTTPException(
            status_code=500,
            detail="Email service is not configured."
        )

    payload = {
        "from": "Keerthana Portfolio <onboarding@resend.dev>",
        "to": [contact_email],
        "reply_to": str(data.email),
        "subject": f"Portfolio Contact: {data.subject}",
        "text": (
            f"New message from your portfolio\n\n"
            f"Name: {data.name}\n"
            f"Email: {data.email}\n"
            f"Subject: {data.subject}\n\n"
            f"Message:\n{data.message}"
        ),
    }

    try:
        async with httpx.AsyncClient(timeout=15) as client:
            response = await client.post(
                "https://api.resend.com/emails",
                headers={
                    "Authorization": f"Bearer {api_key}",
                    "Content-Type": "application/json",
                },
                json=payload,
            )

        if response.status_code not in (200, 201):
            raise HTTPException(
                status_code=502,
                detail="Unable to deliver your email right now."
            )

        return {
            "success": True,
            "message": "Your message was sent successfully!"
        }

    except httpx.RequestError:
        raise HTTPException(
            status_code=503,
            detail="Email service is temporarily unavailable."
        )

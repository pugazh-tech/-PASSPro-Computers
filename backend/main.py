
import os
from pathlib import Path
from datetime import datetime, timedelta, timezone

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, Field
from jose import jwt, JWTError
from pwdlib import PasswordHash

from database import create_db_connection


# Load environment variables
env_path = Path(__file__).with_name(".env")
load_dotenv(env_path)

ADMIN_USERNAME = os.getenv("ADMIN_USERNAME")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD")
JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")

if not ADMIN_USERNAME or not ADMIN_PASSWORD or not JWT_SECRET_KEY:
    raise RuntimeError("Admin credentials or JWT secret are missing from backend/.env")


# Application settings
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

app = FastAPI(
    title="PASSPro Computers API",
    description="Backend API for PASSPro Computers",
    version="1.0.0"
)


# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5175",
        "http://localhost:5176"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Security setup
security = HTTPBearer()
password_hash = PasswordHash.recommended()

# Hash the configured admin password
ADMIN_PASSWORD_HASH = password_hash.hash(ADMIN_PASSWORD)


# Customer enquiry data structure
class Enquiry(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: str = Field(min_length=5, max_length=255)
    phone: str = Field(default="", max_length=20)
    service: str = Field(default="", max_length=100)
    message: str = Field(min_length=5)


# Admin login data structure
class AdminLogin(BaseModel):
    username: str
    password: str


# Create JWT access token
def create_access_token(username: str):
    expires = datetime.now(timezone.utc) + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    payload = {
        "sub": username,
        "exp": expires
    }

    return jwt.encode(
        payload,
        JWT_SECRET_KEY,
        algorithm=ALGORITHM
    )


# Verify admin token
def get_current_admin(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    try:
        payload = jwt.decode(
            token,
            JWT_SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        username = payload.get("sub")

        if username != ADMIN_USERNAME:
            raise HTTPException(
                status_code=401,
                detail="Invalid admin credentials"
            )

        return username

    except JWTError:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired login token"
        )


# Home API
@app.get("/")
def home():
    return {
        "message": "Welcome to PASSPro Computers!",
        "status": "Backend is running successfully"
    }


# Health check API
@app.get("/health")
def health_check():
    return {"status": "healthy"}


# Submit customer enquiry
@app.post("/enquiries")
def create_enquiry(enquiry: Enquiry):

    connection = create_db_connection()

    if connection is None:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )

    cursor = None

    try:
        cursor = connection.cursor()

        query = """
            INSERT INTO contact_enquiries
            (name, email, phone, service, message)
            VALUES (%s, %s, %s, %s, %s)
        """

        values = (
            enquiry.name,
            enquiry.email,
            enquiry.phone,
            enquiry.service,
            enquiry.message
        )

        cursor.execute(query, values)
        connection.commit()

        return {
            "message": "Your enquiry was submitted successfully!",
            "enquiry_id": cursor.lastrowid
        }

    except Exception:
        connection.rollback()

        raise HTTPException(
            status_code=500,
            detail="Unable to save your enquiry"
        )

    finally:
        if cursor is not None:
            cursor.close()

        connection.close()


# ADMIN LOGIN API
@app.post("/admin/login")
def admin_login(admin: AdminLogin):

    if admin.username != ADMIN_USERNAME:
        raise HTTPException(
            status_code=401,
            detail="Incorrect username or password"
        )

    if not password_hash.verify(
        admin.password,
        ADMIN_PASSWORD_HASH
    ):
        raise HTTPException(
            status_code=401,
            detail="Incorrect username or password"
        )

    access_token = create_access_token(admin.username)

    return {
        "message": "Admin login successful",
        "access_token": access_token,
        "token_type": "bearer"
    }


# VIEW CUSTOMER ENQUIRIES
# Only authenticated admins can access this API
@app.get("/admin/enquiries")
def get_all_enquiries(
    current_admin: str = Depends(get_current_admin)
):

    connection = create_db_connection()

    if connection is None:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )

    cursor = None

    try:
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT *
            FROM contact_enquiries
            ORDER BY id DESC
        """

        cursor.execute(query)
        enquiries = cursor.fetchall()

        return {
            "message": "Enquiries retrieved successfully",
            "total": len(enquiries),
            "enquiries": enquiries
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve enquiries"
        )

    finally:
        if cursor is not None:
            cursor.close()

        connection.close()

from fastapi import FastAPI, HTTPException
from starlette.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
from dotenv import load_dotenv
from supabase import create_client, Client

# Load environment variables
load_dotenv()

# Create FastAPI app FIRST
app = FastAPI(
    title="ShopSphere API",
    description="E-commerce API for ShopSphere",
    version="1.0.0"
)

# Import auth router AFTER app creation
from auth import router as auth_router

# Register auth routes
app.include_router(auth_router)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Supabase
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise Exception(
        "SUPABASE_URL or SUPABASE_KEY missing from .env"
    )

supabase: Client = create_client(
    SUPABASE_URL,
    SUPABASE_KEY
)

# ==========================
# MODELS
# ==========================

class Product(BaseModel):
    id: Optional[int] = None
    name: str
    price: float
    image: str


class CartItem(BaseModel):
    id: Optional[int] = None
    user_id: str
    product_id: int
    quantity: int = 1


class WishlistItem(BaseModel):
    id: Optional[int] = None
    user_id: str
    product_id: int


class User(BaseModel):
    id: Optional[str] = None
    email: str
    full_name: Optional[str] = None


# ==========================
# HEALTH CHECK
# ==========================

@app.get("/")
def read_root():
    return {
        "message": "ShopSphere API Running",
        "version": "1.0.0"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
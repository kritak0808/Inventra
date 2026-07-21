from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from src.core.database import get_db
from src.core.security import get_password_hash, verify_password, create_access_token, get_current_user_payload, TokenPayload
from src.models.all_models import User, UserRoleEnum

router = APIRouter(prefix="/auth", tags=["Identity & Access Management"])

class LoginRequest(BaseModel):
    email: str
    password: str
    tenant_id: str = "tenant_global_enterprise"

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_email: str
    role: str
    tenant_id: str
    full_name: str

class UserProfileResponse(BaseModel):
    id: str
    email: str
    full_name: str
    role: str
    tenant_id: str
    permissions: list[str]

@router.post("/login", response_model=TokenResponse)
async def login(req: LoginRequest, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.email == req.email))
    user = result.scalars().first()
    
    if not user or not verify_password(req.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
        
    permissions = ["read:all", "write:all", "admin:all"] if user.role == UserRoleEnum.SYSTEM_ADMIN else ["read:all", "write:operational"]
    token = create_access_token(
        subject=user.email,
        tenant_id=req.tenant_id,
        role=user.role,
        permissions=permissions
    )
    
    return TokenResponse(
        access_token=token,
        user_email=user.email,
        role=user.role,
        tenant_id=req.tenant_id,
        full_name=user.full_name
    )

@router.get("/me", response_model=UserProfileResponse)
async def get_me(payload: TokenPayload = Depends(get_current_user_payload), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.email == payload.sub))
    user = result.scalars().first()
    if not user:
        return UserProfileResponse(
            id="demo-user-id",
            email=payload.sub or "executive@inventra.ai",
            full_name="Enterprise Director",
            role=payload.role or "CSCO",
            tenant_id=payload.tenant_id or "tenant_global_enterprise",
            permissions=["read:all", "write:all"]
        )
    return UserProfileResponse(
        id=user.id,
        email=user.email,
        full_name=user.full_name,
        role=user.role,
        tenant_id=payload.tenant_id or user.tenant_id,
        permissions=payload.permissions or ["read:all"]
    )

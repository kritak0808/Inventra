from fastapi import APIRouter, Depends
from pydantic import BaseModel
from src.core.security import get_tenant_id
from src.services.platform_ai_engine import PlatformAIEngine

router = APIRouter(prefix="/developer-portal", tags=["Developer Portal & API Key Management"])

class CreateApiKeySchema(BaseModel):
    key_name: str

@router.get("/keys")
async def get_api_keys(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 2,
        "data": [
            {"key_name": "Production ERP Integration Key", "masked_key": "inv_live_8f9a...0412", "rate_limit_per_min": 1000, "status": "ACTIVE", "created_at": "2026-01-15"},
            {"key_name": "WMS Mobile Scanner Key", "masked_key": "inv_live_4b2c...8890", "rate_limit_per_min": 500, "status": "ACTIVE", "created_at": "2026-03-01"}
        ]
    }

@router.post("/generate-key")
async def generate_new_api_key(payload: CreateApiKeySchema):
    new_key = PlatformAIEngine.generate_api_key(payload.key_name)
    return {"success": True, "api_key_data": new_key}

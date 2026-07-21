from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id

router = APIRouter(prefix="/enterprise-config", tags=["Enterprise Configuration Center"])

@router.get("/global-settings")
async def get_enterprise_global_settings(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "settings": {
            "base_currency": "USD",
            "supported_currencies": ["USD", "EUR", "GBP", "JPY"],
            "language": "en-US",
            "time_zone": "UTC",
            "fiscal_year_start": "JANUARY_01"
        }
    }

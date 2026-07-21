from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id

router = APIRouter(prefix="/white-label", tags=["White-Label Branding Engine"])

@router.get("/theme")
async def get_white_label_theme(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "theme": {
            "company_name": "Inventra Enterprise AI",
            "logo_url": "/assets/logo.png",
            "primary_color_hex": "#06b6d4",
            "custom_domain": "supplychain.inventra.ai"
        }
    }

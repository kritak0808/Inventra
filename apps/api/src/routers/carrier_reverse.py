from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id

router = APIRouter(prefix="/carrier-reverse", tags=["Carrier Management & Reverse Logistics"])

@router.get("/carriers")
async def get_carriers(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 3,
        "data": [
            {"id": "c-1", "name": "Apex Global Logistics", "rate_per_km": 1.85, "otif_pct": 99.1, "rank": 1, "status": "PREFERRED"},
            {"id": "c-2", "name": "DHL Supply Chain Express", "rate_per_km": 1.95, "otif_pct": 98.2, "rank": 2, "status": "ACTIVE"},
            {"id": "c-3", "name": "Kuehne + Nagel Freight", "rate_per_km": 2.10, "otif_pct": 96.5, "rank": 3, "status": "ACTIVE"}
        ]
    }

@router.get("/returns")
async def get_reverse_logistics_returns(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 2,
        "data": [
            {"return_code": "RET-2026-901", "customer": "BMW Manufacturing AG", "product_sku": "SKU-AUTO-402", "reason": "Warranty Core Exchange", "disposition": "REFURBISH", "status": "PICKUP_SCHEDULED"},
            {"return_code": "RET-2026-902", "customer": "Siemens Mobility", "product_sku": "SKU-ELEC-904", "reason": "Excess Stock Return", "disposition": "RESTOCK", "status": "IN_INSPECTION"}
        ]
    }

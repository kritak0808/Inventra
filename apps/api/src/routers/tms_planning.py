from fastapi import APIRouter, Depends
from pydantic import BaseModel
from src.core.security import get_tenant_id
from src.services.logistics_ai_engine import LogisticsAIEngine

router = APIRouter(prefix="/tms-planning", tags=["Transportation Management System (TMS)"])

class OptimizeMultimodalSchema(BaseModel):
    origin: str
    destination: str
    total_weight_tons: float

@router.get("/freight-orders")
async def get_freight_orders(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 2,
        "data": [
            {
                "id": "fo-101",
                "order_code": "FO-2026-904",
                "transport_mode": "INTERMODAL",
                "origin": "Port of Rotterdam",
                "destination": "Facility Central (Frankfurt Hub)",
                "total_weight_kg": 18500.0,
                "freight_cost_usd": 2100.00,
                "co2_emissions_kg": 180.0,
                "status": "IN_TRANSIT"
            },
            {
                "id": "fo-102",
                "order_code": "FO-2026-905",
                "transport_mode": "ROAD_FREIGHT",
                "origin": "Facility North (Hamburg)",
                "destination": "Facility South (Munich)",
                "total_weight_kg": 9400.0,
                "freight_cost_usd": 1850.00,
                "co2_emissions_kg": 240.0,
                "status": "PLANNED"
            }
        ]
    }

@router.post("/optimize-multimodal")
async def optimize_multimodal(payload: OptimizeMultimodalSchema):
    optimization = LogisticsAIEngine.optimize_multimodal_route(payload.origin, payload.destination, payload.total_weight_tons)
    return {"success": True, "multimodal_optimization": optimization}

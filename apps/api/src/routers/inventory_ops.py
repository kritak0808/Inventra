from fastapi import APIRouter, Depends
from pydantic import BaseModel
from src.core.security import get_tenant_id
from src.services.wms_ai_engine import WMSAIEngine

router = APIRouter(prefix="/inventory-ops", tags=["Enterprise Inventory Operations & Wave Picking"])

class OptimizeRouteSchema(BaseModel):
    pick_locations: list[dict]

class RecommendPutawaySchema(BaseModel):
    product_sku: str
    weight_kg: float
    is_cold_storage: bool = False

@router.get("/waves")
async def get_picking_waves(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 2,
        "data": [
            {
                "id": "wave-101",
                "wave_code": "WAVE-2026-088",
                "picking_type": "WAVE_ZONE_PICKING",
                "status": "IN_PROGRESS",
                "total_pick_units": 150,
                "completed_pick_units": 88,
                "assigned_pickers": ["Elena Vance", "Marcus Kane"],
                "ai_route_distance_meters": 420.0,
                "distance_saved_meters": 260.0
            },
            {
                "id": "wave-102",
                "wave_code": "WAVE-2026-089",
                "picking_type": "BATCH_CLUSTER_PICKING",
                "status": "RELEASED",
                "total_pick_units": 90,
                "completed_pick_units": 0,
                "assigned_pickers": ["Johann Mueller"],
                "ai_route_distance_meters": 310.0,
                "distance_saved_meters": 180.0
            }
        ]
    }

@router.post("/optimize-pick-path")
async def optimize_pick_path(payload: OptimizeRouteSchema):
    optimization = WMSAIEngine.optimize_pick_route(payload.pick_locations)
    return {"success": True, "route_optimization": optimization}

@router.post("/recommend-putaway")
async def recommend_putaway(payload: RecommendPutawaySchema):
    recommendation = WMSAIEngine.recommend_putaway_bin(payload.product_sku, payload.weight_kg, payload.is_cold_storage)
    return {"success": True, "putaway_recommendation": recommendation}

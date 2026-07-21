from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id
from src.services.executive_ai_engine import ExecutiveAIEngine

router = APIRouter(prefix="/executive-cockpit", tags=["Boardroom Executive Command Center"])

@router.get("/health-score")
async def get_global_health_score(tenant_id: str = Depends(get_tenant_id)):
    score_data = ExecutiveAIEngine.calculate_global_health_score()
    return {"success": True, "health_score_data": score_data}

@router.get("/strategic-objectives")
async def get_strategic_objectives(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 3,
        "data": [
            {"title": "Global Network OTIF > 98.0%", "current": 98.4, "target": 98.0, "unit": "%", "status": "ON_TRACK"},
            {"title": "Working Capital Cash Cycle < 20 Days", "current": 17.5, "target": 20.0, "unit": "Days", "status": "ON_TRACK"},
            {"title": "Scope 3 Supply Chain CO2 Reduction", "current": 340.0, "target": 300.0, "unit": "Tons", "status": "NEEDS_ATTENTION"}
        ]
    }

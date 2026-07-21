from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id
from src.services.ops_ai_engine import OperationsAIEngine

router = APIRouter(prefix="/observability-api", tags=["Enterprise Observability Center"])

@router.get("/metrics")
async def get_observability_metrics(tenant_id: str = Depends(get_tenant_id)):
    metrics = OperationsAIEngine.calculate_observability_health()
    return {"success": True, "metrics": metrics}

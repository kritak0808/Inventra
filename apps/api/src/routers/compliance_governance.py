from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id
from src.services.ops_ai_engine import OperationsAIEngine

router = APIRouter(prefix="/compliance-governance", tags=["Compliance Center (SOC2 / ISO 27001 / GDPR)"])

@router.get("/scorecard")
async def get_compliance_scorecard(tenant_id: str = Depends(get_tenant_id)):
    scorecard = OperationsAIEngine.calculate_compliance_score()
    return {"success": True, "scorecard": scorecard}

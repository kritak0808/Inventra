from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id
from src.services.ops_ai_engine import OperationsAIEngine

router = APIRouter(prefix="/security-soc", tags=["Security Operations Center (SOC) & IAM Governance"])

@router.get("/threats")
async def get_soc_threat_alerts(tenant_id: str = Depends(get_tenant_id)):
    threats = OperationsAIEngine.audit_security_soc_threats()
    return {"success": True, "threat_data": threats}

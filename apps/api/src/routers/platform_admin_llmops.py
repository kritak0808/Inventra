from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id
from src.services.ops_ai_engine import OperationsAIEngine

router = APIRouter(prefix="/platform-admin-llmops", tags=["Platform Administration & AI LLMOps"])

@router.get("/feature-flags")
async def get_feature_flags(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "flags": [
            {"flag_key": "ENABLE_PHASE_7_OBSERVABILITY", "title": "Real-Time Observability Engine", "is_enabled": True},
            {"flag_key": "ENABLE_WHAT_IF_SIMULATOR", "title": "Digital What-If Disruption Simulator", "is_enabled": True},
            {"flag_key": "ENABLE_AI_COPILOT_STREAMING", "title": "AI Copilot Response Streaming", "is_enabled": True}
        ]
    }

@router.get("/llmops-analytics")
async def get_llmops_analytics(tenant_id: str = Depends(get_tenant_id)):
    analytics = OperationsAIEngine.calculate_llmops_usage()
    return {"success": True, "llmops": analytics}

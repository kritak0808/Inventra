from fastapi import APIRouter, Depends
from src.services.saas_ai_engine import SaasAIEngine

router = APIRouter(prefix="/architecture-docs", tags=["System Architecture Documentation Generator"])

@router.get("/diagram")
async def get_architecture_diagram():
    diagram = SaasAIEngine.generate_architecture_diagram()
    return {"success": True, "mermaid_diagram": diagram}

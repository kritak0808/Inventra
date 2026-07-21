from fastapi import APIRouter, Depends
from pydantic import BaseModel

from src.core.security import get_tenant_id
from src.services.ai_engine import InventraAIEngine

router = APIRouter(prefix="/copilot", tags=["Agentic AI Copilot"])

class CopilotQueryRequest(BaseModel):
    prompt: str

@router.post("/query")
async def process_copilot_prompt(payload: CopilotQueryRequest, tenant_id: str = Depends(get_tenant_id)):
    agent_output = InventraAIEngine.copilot_query_supervisor(payload.prompt, tenant_id)
    return {
        "success": True,
        "result": agent_output
    }

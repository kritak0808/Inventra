from fastapi import APIRouter, Depends
from pydantic import BaseModel
from src.core.security import get_tenant_id
from src.services.platform_ai_engine import PlatformAIEngine

router = APIRouter(prefix="/workflow-engine-v2", tags=["Visual Workflow Automation Engine"])

class GenerateWorkflowSchema(BaseModel):
    prompt: str

@router.get("/workflows")
async def get_workflow_definitions(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 2,
        "data": [
            {
                "id": "wf-101",
                "workflow_code": "WF-AUTO-PO-SLACK",
                "title": "Auto-Post Slack Alert on High-Value PO Approval (>$50k)",
                "status": "ACTIVE",
                "trigger_event": "inventra.po.approved",
                "version": 2,
                "execution_count": 1420,
                "last_run": "2026-07-22T02:10:00Z"
            },
            {
                "id": "wf-102",
                "workflow_code": "WF-SHIPMENT-DELAY-TEAMS",
                "title": "Dispatch Teams Alert & Re-route on Shipment Delay >30m",
                "status": "ACTIVE",
                "trigger_event": "inventra.shipment.delayed",
                "version": 1,
                "execution_count": 480,
                "last_run": "2026-07-22T02:05:00Z"
            }
        ]
    }

@router.post("/ai-generate")
async def ai_generate_workflow(payload: GenerateWorkflowSchema):
    generated = PlatformAIEngine.generate_workflow_from_prompt(payload.prompt)
    return {"success": True, "generated_workflow": generated}

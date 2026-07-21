from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from src.core.database import get_db
from src.core.security import get_tenant_id
from src.models.all_models import WorkflowRule

router = APIRouter(prefix="/workflows", tags=["Workflow Automation Engine"])

class CreateWorkflowSchema(BaseModel):
    name: str
    trigger_event: str
    condition_json: dict
    actions_json: list[dict]

@router.get("/rules")
async def get_rules(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(WorkflowRule))
    rules = result.scalars().all()
    if not rules:
        # Default enterprise rule node setup for React Flow visual graph
        return {
            "success": True,
            "count": 2,
            "data": [
                {
                    "id": "wf-rule-101",
                    "name": "Automated Stockout Buffer Trigger",
                    "trigger_event": "STOCK_BELOW_SAFETY",
                    "condition_json": {"field": "days_of_inventory", "operator": "<", "value": 5},
                    "actions_json": [
                        {"type": "GENERATE_AI_PO_DRAFT", "params": {"auto_approve_if_below": 10000}},
                        {"type": "SEND_SLACK_ALERT", "channel": "#procurement-alerts"}
                    ],
                    "is_enabled": True
                },
                {
                    "id": "wf-rule-102",
                    "name": "Shipment Delay Transit Reroute",
                    "trigger_event": "SHIPMENT_DELAYED",
                    "condition_json": {"field": "delay_minutes", "operator": ">", "value": 30},
                    "actions_json": [
                        {"type": "RECALCULATE_ETA", "params": {}},
                        {"type": "NOTIFY_CUSTOMER_LOGISTICS", "params": {}}
                    ],
                    "is_enabled": True
                }
            ]
        }
    return {"success": True, "count": len(rules), "data": rules}

@router.post("/rules")
async def create_workflow_rule(payload: CreateWorkflowSchema, tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    rule = WorkflowRule(
        tenant_id=tenant_id,
        name=payload.name,
        trigger_event=payload.trigger_event,
        condition_json=payload.condition_json,
        actions_json=payload.actions_json
    )
    db.add(rule)
    await db.commit()
    await db.refresh(rule)
    return {"success": True, "data": rule}

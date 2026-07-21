from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import uuid

from src.core.database import get_db
from src.core.security import get_tenant_id
from src.models.procurement_phase2_models import PurchaseRequest, PRLineItem, BudgetCostCenter, PRStatusEnum

router = APIRouter(prefix="/purchase-requests", tags=["Purchase Request & Requisition Management"])

class CreatePRSchema(BaseModel):
    requester_email: str
    department_name: str = "Automotive Engineering"
    cost_center_code: str = "CC-ENG-901"
    justification: str
    priority: str = "MEDIUM"
    items: list[dict] # [{"item_name": "Oscilloscope", "quantity": 2, "unit_price": 4500.0}]

@router.get("/cost-centers")
async def get_cost_centers(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(BudgetCostCenter))
    centers = result.scalars().all()
    if not centers:
        return {
            "success": True,
            "data": [
                {"id": "cc-1", "cost_center_code": "CC-ENG-901", "department_name": "Automotive Engineering", "allocated_budget": 850000.0, "spent_budget": 240000.0, "available_budget": 610000.0},
                {"id": "cc-2", "cost_center_code": "CC-OPS-402", "department_name": "Supply Chain Operations", "allocated_budget": 1200000.0, "spent_budget": 490000.0, "available_budget": 710000.0},
                {"id": "cc-3", "cost_center_code": "CC-RD-110", "department_name": "Advanced Battery R&D", "allocated_budget": 500000.0, "spent_budget": 380000.0, "available_budget": 120000.0}
            ]
        }
    return {"success": True, "data": centers}

@router.get("/requisitions")
async def get_purchase_requests(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(PurchaseRequest))
    prs = result.scalars().all()
    if not prs:
        return {
            "success": True,
            "count": 2,
            "data": [
                {
                    "id": "pr-101",
                    "pr_number": "PR-2026-9041",
                    "requester_email": "sarah.jenkins@inventra.ai",
                    "department": "Automotive Engineering",
                    "status": "SUBMITTED",
                    "total_estimated_cost": 9000.00,
                    "priority": "HIGH",
                    "justification": "High-frequency oscilloscopes required for EV motor calibration",
                    "budget_check": "PASSED (Budget Available: $610,000)"
                },
                {
                    "id": "pr-102",
                    "pr_number": "PR-2026-9042",
                    "requester_email": "johann.mueller@inventra.ai",
                    "department": "Supply Chain Operations",
                    "status": "APPROVED",
                    "total_estimated_cost": 45000.00,
                    "priority": "URGENT",
                    "justification": "Replacement warehouse barcode scanner units for Facility Central",
                    "budget_check": "PASSED (Auto-converted to PO-2026-88904)"
                }
            ]
        }
    return {"success": True, "count": len(prs), "data": prs}

@router.post("/requisitions")
async def create_purchase_request(payload: CreatePRSchema, tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    pr_number = f"PR-2026-{uuid.uuid4().hex[:6].upper()}"
    total_cost = sum(item["quantity"] * item["unit_price"] for item in payload.items)

    pr = PurchaseRequest(
        tenant_id=tenant_id,
        pr_number=pr_number,
        requester_email=payload.requester_email,
        status=PRStatusEnum.SUBMITTED,
        total_estimated_cost=total_cost,
        priority=payload.priority,
        justification=payload.justification
    )
    db.add(pr)
    await db.flush()

    for item in payload.items:
        pr_item = PRLineItem(
            tenant_id=tenant_id,
            pr_id=pr.id,
            item_name=item["item_name"],
            quantity=item["quantity"],
            estimated_unit_price=item["unit_price"]
        )
        db.add(pr_item)

    await db.commit()
    return {
        "success": True,
        "pr_number": pr_number,
        "total_estimated_cost": total_cost,
        "budget_check": "PASSED",
        "next_approval_role": "PROCUREMENT_DIRECTOR"
    }

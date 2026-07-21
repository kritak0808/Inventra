from fastapi import APIRouter, Depends
from pydantic import BaseModel

from src.core.security import get_tenant_id

router = APIRouter(prefix="/approval-engine", tags=["Configurable Approval Workflow Engine"])

class CreatePolicySchema(BaseModel):
    policy_name: str
    domain_type: str # PO, PR, INVOICE, CONTRACT
    min_amount: float
    max_amount: float
    approver_role: str

@router.get("/policies")
async def get_approval_policies(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 4,
        "data": [
            {
                "id": "pol-1",
                "policy_name": "Tier 1 Standard Operational PO Approval",
                "domain_type": "PO",
                "min_amount": 0.0,
                "max_amount": 10000.0,
                "approver_role": "INVENTORY_ANALYST",
                "mode": "AUTO_APPROVE",
                "sequence": 1
            },
            {
                "id": "pol-2",
                "policy_name": "Tier 2 Mid-Range Procurement Review",
                "domain_type": "PO",
                "min_amount": 10000.01,
                "max_amount": 100000.0,
                "approver_role": "PROCUREMENT_DIRECTOR",
                "mode": "SINGLE_APPROVAL",
                "sequence": 2
            },
            {
                "id": "pol-3",
                "policy_name": "Tier 3 Executive CSCO Board Approval",
                "domain_type": "PO",
                "min_amount": 100000.01,
                "max_amount": 10000000.0,
                "approver_role": "CSCO",
                "mode": "PARALLEL_DUAL_APPROVAL",
                "sequence": 3
            },
            {
                "id": "pol-4",
                "policy_name": "Contract Legal Risk Approval Policy",
                "domain_type": "CONTRACT",
                "min_amount": 500000.0,
                "max_amount": 50000000.0,
                "approver_role": "GENERAL_COUNSEL",
                "mode": "PARALLEL_APPROVAL",
                "sequence": 1
            }
        ]
    }

@router.get("/queue")
async def get_approval_queue(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 2,
        "data": [
            {
                "approval_id": "appr-901",
                "document_type": "PO",
                "document_code": "PO-2026-88904",
                "requester": "Sarah Jenkins",
                "amount": 62500.00,
                "required_role": "PROCUREMENT_DIRECTOR",
                "submitted_at": "2026-07-21T18:30:00Z",
                "status": "PENDING_YOUR_APPROVAL"
            },
            {
                "approval_id": "appr-902",
                "document_type": "PR",
                "document_code": "PR-2026-9041",
                "requester": "Johann Mueller",
                "amount": 9000.00,
                "required_role": "PROCUREMENT_DIRECTOR",
                "submitted_at": "2026-07-21T19:15:00Z",
                "status": "PENDING_YOUR_APPROVAL"
            }
        ]
    }

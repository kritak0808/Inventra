from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id

router = APIRouter(prefix="/sop-planning", tags=["Sales & Operations Planning (S&OP)"])

@router.get("/consensus-plans")
async def get_sop_consensus_plans(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 1,
        "data": [
            {
                "plan_code": "SOP-2026-Q3",
                "unconstrained_demand_units": 15000.0,
                "constrained_supply_units": 14200.0,
                "consensus_agreed_units": 14500.0,
                "capacity_utilization_pct": 96.5,
                "executive_approval_status": "APPROVED_BY_CSCO"
            }
        ]
    }

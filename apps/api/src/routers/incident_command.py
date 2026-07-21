from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id

router = APIRouter(prefix="/incident-command", tags=["Incident Management & On-Call Runbooks"])

@router.get("/incidents")
async def get_system_incidents(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 1,
        "data": [
            {
                "id": "inc-101",
                "incident_code": "INC-2026-042",
                "title": "Minor Redis Latency Spike in EU-Central Node",
                "severity": "P3_MINOR",
                "status": "RESOLVED",
                "resolved_in_mins": 4,
                "on_call_lead": "DevOps Incident Lead (Johann M.)"
            }
        ]
    }

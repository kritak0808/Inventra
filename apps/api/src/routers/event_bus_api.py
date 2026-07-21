from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id

router = APIRouter(prefix="/event-bus", tags=["Enterprise Event Bus & Dead Letter Queue (DLQ)"])

@router.get("/topics")
async def get_event_bus_topics(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 4,
        "data": [
            {"topic": "inventra.events.inventory.updated", "events_published_total": 142000, "status": "ACTIVE"},
            {"topic": "inventra.events.shipment.created", "events_published_total": 45000, "status": "ACTIVE"},
            {"topic": "inventra.events.po.approved", "events_published_total": 12400, "status": "ACTIVE"},
            {"topic": "inventra.events.telemetry.alert", "events_published_total": 8900, "status": "ACTIVE"}
        ]
    }

@router.get("/dead-letter-queue")
async def get_dead_letter_queue(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 1,
        "data": [
            {
                "id": "dlq-101",
                "topic": "inventra.events.po.approved",
                "payload_snippet": '{"po_number": "PO-2026-88904", "amount": 62500.00}',
                "failure_reason": "HTTP 503 Service Unavailable on External SAP Webhook Target",
                "retry_count": 3,
                "status": "HELD_FOR_REPLAY"
            }
        ]
    }

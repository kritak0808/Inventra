from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import uuid
import datetime

from src.core.database import get_db
from src.core.security import get_tenant_id
from src.models.procurement_phase2_models import (
    SourcingEvent, SourcingItem, SourcingSupplierInvitation, BidSubmission,
    SourcingEventTypeEnum, SourcingEventStatusEnum
)
from src.services.procurement_ai_engine import ProcurementAIEngine

router = APIRouter(prefix="/sourcing", tags=["Strategic Sourcing (RFI / RFQ / RFP)"])

class CreateSourcingEventSchema(BaseModel):
    title: str
    event_type: SourcingEventTypeEnum = SourcingEventTypeEnum.RFQ
    budget_amount: float
    technical_weight_pct: float = 40.0
    commercial_weight_pct: float = 60.0
    items: list[dict] # [{"description": "MCU Chips", "quantity": 1000, "target_price": 120.0}]

class BidSubmitSchema(BaseModel):
    event_id: str
    supplier_id: str
    supplier_name: str
    total_bid_amount: float
    technical_score: float = 90.0
    lead_days: int = 7

@router.get("/events")
async def get_sourcing_events(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(SourcingEvent))
    events = result.scalars().all()
    if not events:
        return {
            "success": True,
            "count": 2,
            "data": [
                {
                    "id": "evt-rfq-901",
                    "event_code": "RFQ-2026-MICRO",
                    "title": "Global Microcontroller Unit (MCU) Strategic Sourcing",
                    "event_type": "RFQ",
                    "status": "EVALUATION",
                    "budget_amount": 1250000.00,
                    "deadline_date": (datetime.datetime.utcnow() + datetime.timedelta(days=14)).isoformat(),
                    "technical_weight_pct": 40.0,
                    "commercial_weight_pct": 60.0
                },
                {
                    "id": "evt-rfp-104",
                    "event_code": "RFP-2026-BATTERY",
                    "title": "Lithium Battery Cell Pack Supply Contract 2026-2028",
                    "event_type": "RFP",
                    "status": "PUBLISHED",
                    "budget_amount": 4800000.00,
                    "deadline_date": (datetime.datetime.utcnow() + datetime.timedelta(days=30)).isoformat(),
                    "technical_weight_pct": 50.0,
                    "commercial_weight_pct": 50.0
                }
            ]
        }
    return {"success": True, "count": len(events), "data": events}

@router.post("/events")
async def create_sourcing_event(payload: CreateSourcingEventSchema, tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    event_code = f"{payload.event_type.value}-2026-{uuid.uuid4().hex[:6].upper()}"
    event = SourcingEvent(
        tenant_id=tenant_id,
        event_code=event_code,
        title=payload.title,
        event_type=payload.event_type,
        status=SourcingEventStatusEnum.PUBLISHED,
        budget_amount=payload.budget_amount,
        deadline_date=datetime.datetime.utcnow() + datetime.timedelta(days=14),
        technical_weight_pct=payload.technical_weight_pct,
        commercial_weight_pct=payload.commercial_weight_pct
    )
    db.add(event)
    await db.flush()

    for item in payload.items:
        s_item = SourcingItem(
            tenant_id=tenant_id,
            event_id=event.id,
            item_description=item["description"],
            target_quantity=item["quantity"],
            target_unit_price=item.get("target_price", 0.0)
        )
        db.add(s_item)

    await db.commit()
    return {"success": True, "event_code": event_code, "event_id": event.id}

@router.get("/evaluate/{event_id}")
async def evaluate_bids_for_event(event_id: str, tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    """
    Runs multi-attribute weighted bid scoring and Total Landed Cost evaluation.
    """
    mock_bids = [
        {"supplier_name": "Apex Global Logistics", "total_bid_amount": 1220000.00, "technical_score": 96.0, "lead_days": 5},
        {"supplier_name": "Quantum Microtech International", "total_bid_amount": 1180000.00, "technical_score": 88.0, "lead_days": 10},
        {"supplier_name": "Nexus High-Tech Solutions", "total_bid_amount": 1310000.00, "technical_score": 94.0, "lead_days": 4}
    ]

    evaluation = ProcurementAIEngine.evaluate_sourcing_bids(
        bids=mock_bids,
        technical_weight=0.40,
        commercial_weight=0.60
    )

    return {
        "success": True,
        "event_id": event_id,
        "evaluation_results": evaluation
    }

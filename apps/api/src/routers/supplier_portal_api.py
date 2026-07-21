from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

router = APIRouter(prefix="/supplier-portal", tags=["External Supplier Workspace Portal"])

class AcknowledgePOSchema(BaseModel):
    po_number: str
    action: str # ACCEPT, REJECT, PROPOSE_AMENDMENT
    notes: str = ""

class SubmitRFQBidSchema(BaseModel):
    event_code: str
    supplier_code: str
    total_bid_amount: float
    unit_price: float
    lead_time_days: int

@router.get("/my-orders/{supplier_code}")
async def get_supplier_orders(supplier_code: str):
    """
    Supplier portal endpoint to fetch active POs assigned to the vendor.
    """
    return {
        "success": True,
        "supplier_code": supplier_code,
        "orders": [
            {
                "po_number": "PO-2026-88904",
                "warehouse": "Facility Central (Frankfurt)",
                "total_amount": 62500.00,
                "status": "SENT_TO_VENDOR",
                "expected_delivery": "2026-07-28",
                "items_count": 1,
                "items": [
                    {"product": "Quantum-7 Microcontroller Unit", "quantity": 350, "unit_price": 125.00}
                ]
            },
            {
                "po_number": "PO-2026-77102",
                "warehouse": "Facility North (Hamburg)",
                "total_amount": 20000.00,
                "status": "ACKNOWLEDGED",
                "expected_delivery": "2026-08-05",
                "items_count": 1,
                "items": [
                    {"product": "Lithium Battery Module", "quantity": 5, "unit_price": 4000.00}
                ]
            }
        ]
    }

@router.post("/acknowledge-po")
async def acknowledge_purchase_order(payload: AcknowledgePOSchema):
    return {
        "success": True,
        "po_number": payload.po_number,
        "new_status": "ACKNOWLEDGED" if payload.action == "ACCEPT" else "REJECTED_BY_VENDOR",
        "message": f"Purchase order {payload.action} acknowledged successfully.",
        "timestamp": "2026-07-22T01:48:00Z"
    }

@router.post("/submit-rfq-bid")
async def submit_rfq_bid(payload: SubmitRFQBidSchema):
    return {
        "success": True,
        "event_code": payload.event_code,
        "submission_code": f"BID-2026-{payload.supplier_code}-01",
        "status": "BID_RECEIVED",
        "total_bid_amount": payload.total_bid_amount,
        "message": "Bid submitted into Strategic Sourcing Evaluation Queue."
    }

@router.get("/scorecard/{supplier_code}")
async def get_supplier_scorecard(supplier_code: str):
    """
    Returns supplier performance metrics and scorecard history for vendor self-service portal.
    """
    return {
        "success": True,
        "supplier_code": supplier_code,
        "supplier_name": "Apex Semiconductor GmbH" if supplier_code == "SUPP-APEX" else "Quantum Microtech",
        "composite_score": 98.4 if supplier_code == "SUPP-APEX" else 88.4,
        "metrics": {
            "otif_rate_pct": 99.1 if supplier_code == "SUPP-APEX" else 88.4,
            "quality_pass_pct": 98.5 if supplier_code == "SUPP-APEX" else 89.2,
            "lead_time_variance": 0.0 if supplier_code == "SUPP-APEX" else 3.4,
            "esg_score": 92.0
        },
        "status": "PREFERRED_SUPPLIER" if supplier_code == "SUPP-APEX" else "MEDIUM_RISK"
    }

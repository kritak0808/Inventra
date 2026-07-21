from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from src.core.database import get_db
from src.core.security import get_tenant_id
from src.models.procurement_phase2_models import InvoiceHeader, InvoiceExceptionQueue, InvoiceStatusEnum, ExceptionTypeEnum
from src.services.procurement_ai_engine import ProcurementAIEngine

router = APIRouter(prefix="/invoices-v2", tags=["Advanced Invoice & Exception Queue"])

class ExceptionResolveSchema(BaseModel):
    exception_id: str
    resolution_action: str # e.g. "APPROVE_VARIANCE", "CREDIT_NOTE_ISSUED", "REJECT"
    notes: str

@router.get("/exception-queue")
async def get_invoice_exception_queue(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    """
    Returns invoices held in exception queue for manual/AI review.
    """
    return {
        "success": True,
        "count": 3,
        "data": [
            {
                "id": "exc-101",
                "invoice_number": "INV-2026-9904",
                "supplier_name": "Quantum Microtech International",
                "po_number": "PO-2026-88904",
                "exception_type": "PRICE_MISMATCH",
                "invoice_total": 64200.00,
                "po_expected_total": 62500.00,
                "variance_amount": 1700.00,
                "ocr_confidence_pct": 99.4,
                "description": "Invoice line item price ($128.40) exceeds PO agreed price ($125.00) by +2.7%",
                "status": "PENDING_REVIEW"
            },
            {
                "id": "exc-102",
                "invoice_number": "INV-2026-9904-DUP",
                "supplier_name": "Quantum Microtech International",
                "po_number": "PO-2026-88904",
                "exception_type": "DUPLICATE_INVOICE",
                "invoice_total": 64200.00,
                "po_expected_total": 62500.00,
                "variance_amount": 0.00,
                "ocr_confidence_pct": 100.0,
                "description": "Duplicate invoice number and payload hash detected matching INV-2026-9904",
                "status": "HOLD_REJECT"
            },
            {
                "id": "exc-103",
                "invoice_number": "INV-APEX-402",
                "supplier_name": "Apex Global Logistics",
                "po_number": "PO-2026-77102",
                "exception_type": "QTY_DISCREPANCY",
                "invoice_total": 18500.00,
                "po_expected_total": 20000.00,
                "variance_amount": -1500.00,
                "ocr_confidence_pct": 98.8,
                "description": "Invoiced quantity (185 units) is less than GRN received count (200 units)",
                "status": "PENDING_REVIEW"
            }
        ]
    }

@router.post("/process-ocr")
async def process_ocr_invoice_upload(invoice_number: str = "INV-2026-NEW", amount: float = 62500.0, po_amount: float = 62500.0):
    existing = ["INV-2026-9904-DUP"]
    anomalies = ProcurementAIEngine.detect_invoice_anomalies(invoice_number, amount, po_amount, existing)
    
    return {
        "success": True,
        "ocr_status": "PROCESSED",
        "ocr_confidence": 99.6,
        "anomaly_analysis": anomalies
    }

@router.post("/resolve-exception")
async def resolve_exception(payload: ExceptionResolveSchema):
    return {
        "success": True,
        "exception_id": payload.exception_id,
        "status": "RESOLVED",
        "action_taken": payload.resolution_action,
        "notes": payload.notes,
        "erp_sync": "UPDATED_IN_SAP_ARIBA_CONNECTOR"
    }

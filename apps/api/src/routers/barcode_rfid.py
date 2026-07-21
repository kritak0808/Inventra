from fastapi import APIRouter, Depends
from pydantic import BaseModel
import datetime

from src.core.security import get_tenant_id

router = APIRouter(prefix="/barcode-rfid", tags=["Barcode, QR & RFID Scanning Platform"])

class ValidateScanSchema(BaseModel):
    scanned_code: str
    scan_type: str # BARCODE_RECEIVING, RFID_GATE_PASS, BIN_VALIDATION
    device_id: str = "SCAN-HANDHELD-04"

@router.post("/validate-scan")
async def validate_mobile_scan(payload: ValidateScanSchema):
    is_valid = len(payload.scanned_code) >= 6
    return {
        "success": True,
        "scanned_code": payload.scanned_code,
        "scan_type": payload.scan_type,
        "is_valid": is_valid,
        "matched_entity": {
            "entity_type": "STOCK_UNIT",
            "sku": "SKU-ELEC-904",
            "product_name": "Quantum-7 Microcontroller Unit",
            "assigned_bin": "A04-R12-C-01"
        } if is_valid else None,
        "timestamp": datetime.datetime.utcnow().isoformat()
    }

@router.get("/rfid-readers")
async def get_rfid_readers(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 3,
        "data": [
            {"antenna_id": "ANT-RECEIVING-01", "location": "Receiving Dock #1", "status": "ACTIVE_READING", "reads_last_hour": 1420},
            {"antenna_id": "ANT-SHIPPING-02", "location": "Outbound Shipping Dock #4", "status": "ACTIVE_READING", "reads_last_hour": 890},
            {"antenna_id": "ANT-GATE-03", "location": "Trailer Yard Main Gate", "status": "ACTIVE_READING", "reads_last_hour": 120}
        ]
    }

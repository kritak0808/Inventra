from fastapi import APIRouter, Depends
from pydantic import BaseModel
import datetime

from src.core.security import get_tenant_id

router = APIRouter(prefix="/dock-yard", tags=["Dock & Yard Management"])

@router.get("/doors")
async def get_dock_doors(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 4,
        "data": [
            {"id": "dock-1", "door_code": "DOCK-RECEIVING-01", "door_type": "RECEIVING", "status": "OCCUPIED_UNLOADING", "current_carrier": "Apex Logistics (Truck HH-IV-9021)", "utilization_pct": 88.0},
            {"id": "dock-2", "door_code": "DOCK-RECEIVING-02", "door_type": "RECEIVING", "status": "AVAILABLE", "current_carrier": None, "utilization_pct": 65.0},
            {"id": "dock-3", "door_code": "DOCK-SHIPPING-03", "door_type": "SHIPPING", "status": "OCCUPIED_LOADING", "current_carrier": "DHL Freight (Trailer NL-882)", "utilization_pct": 92.0},
            {"id": "dock-4", "door_code": "DOCK-SHIPPING-04", "door_type": "SHIPPING", "status": "AVAILABLE", "current_carrier": None, "utilization_pct": 72.0}
        ]
    }

@router.get("/appointments")
async def get_dock_appointments(tenant_id: str = Depends(get_tenant_id)):
    today = datetime.date.today().isoformat()
    return {
        "success": True,
        "count": 3,
        "data": [
            {"appointment_id": "app-101", "dock_door": "DOCK-RECEIVING-01", "carrier": "Apex Global Logistics", "trailer": "HH-IV-9021", "scheduled_time": f"{today}T14:00:00Z", "status": "UNLOADING"},
            {"appointment_id": "app-102", "dock_door": "DOCK-SHIPPING-03", "carrier": "DHL Freight Express", "trailer": "NL-882-TR", "scheduled_time": f"{today}T15:30:00Z", "status": "LOADING"},
            {"appointment_id": "app-103", "dock_door": "DOCK-RECEIVING-02", "carrier": "Kuehne + Nagel Logistics", "trailer": "DE-994-KN", "scheduled_time": f"{today}T17:00:00Z", "status": "SCHEDULED"}
        ]
    }

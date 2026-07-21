from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id

router = APIRouter(prefix="/fleet-telematics", tags=["Fleet Management & Telematics"])

@router.get("/vehicles")
async def get_vehicles(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 3,
        "data": [
            {"id": "v-1", "vehicle_code": "TRUCK-EV-01", "vin": "1HGCR2F83HA001234", "license_plate": "HH-IV-9021", "make_model": "Volvo FH Electric 500", "odometer_km": 142500.0, "fuel_level_pct": 92.0, "health_score_pct": 96.0, "status": "IN_TRANSIT"},
            {"id": "v-2", "vehicle_code": "TRUCK-EV-02", "vin": "1HGCR2F83HA005678", "license_plate": "FRA-LOG-402", "make_model": "Mercedes eActros 600", "odometer_km": 89000.0, "fuel_level_pct": 85.0, "health_score_pct": 98.0, "status": "AVAILABLE"},
            {"id": "v-3", "vehicle_code": "TRUCK-DIESEL-03", "vin": "1HGCR2F83HA009999", "license_plate": "M-CT-110", "make_model": "MAN TGX 18.510", "odometer_km": 245000.0, "fuel_level_pct": 45.0, "health_score_pct": 82.0, "status": "AVAILABLE"}
        ]
    }

@router.get("/drivers")
async def get_drivers(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 3,
        "data": [
            {"driver_code": "DRV-101", "full_name": "Johann Mueller", "license": "EU-CLASS-CE-8840", "hos_remaining_hours": 8.5, "safety_score": 98.4, "status": "DRIVING"},
            {"driver_code": "DRV-102", "full_name": "Elena Vance", "license": "EU-CLASS-CE-9901", "hos_remaining_hours": 9.0, "safety_score": 99.1, "status": "ON_REST"},
            {"driver_code": "DRV-103", "full_name": "Marcus Kane", "license": "EU-CLASS-CE-1142", "hos_remaining_hours": 10.5, "safety_score": 96.5, "status": "AVAILABLE"}
        ]
    }

from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id
from src.services.wms_ai_engine import WMSAIEngine

router = APIRouter(prefix="/labor-equipment", tags=["Warehouse Labor & Equipment Telemetry"])

@router.get("/employees")
async def get_warehouse_employees(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 3,
        "data": [
            {"employee_code": "EMP-904", "full_name": "Elena Vance", "assigned_zone": "ZONE-A", "skill_level": "CERTIFIED_FORKLIFT", "pick_rate_ph": 142.5, "travel_time_pct": 28.0, "status": "ON_SHIFT_ACTIVE"},
            {"employee_code": "EMP-402", "full_name": "Marcus Kane", "assigned_zone": "ZONE-B", "skill_level": "HEAVY_EQUIPMENT", "pick_rate_ph": 118.0, "travel_time_pct": 34.0, "status": "ON_SHIFT_ACTIVE"},
            {"employee_code": "EMP-110", "full_name": "Johann Mueller", "assigned_zone": "ZONE-COLD", "skill_level": "COLD_VAULT_OPERATOR", "pick_rate_ph": 95.0, "travel_time_pct": 22.0, "status": "ON_SHIFT_ACTIVE"}
        ]
    }

@router.get("/equipment")
async def get_warehouse_equipment(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 3,
        "data": [
            {"equipment_code": "AGV-ROBOT-01", "type": "AGV_ROBOT", "battery_pct": 94.0, "current_x": 12.5, "current_y": 24.0, "health_score": 98.5, "status": "TRANSPORTING_PALLET"},
            {"equipment_code": "AGV-ROBOT-02", "type": "AGV_ROBOT", "battery_pct": 82.0, "current_x": 38.0, "current_y": 45.2, "health_score": 95.0, "status": "NAVIGATING_TO_DOCK"},
            {"equipment_code": "FORKLIFT-E-04", "type": "FORKLIFT_ELECTRIC", "battery_pct": 68.0, "current_x": 10.0, "current_y": 5.0, "health_score": 78.0, "status": "OPERATIONAL"}
        ]
    }

@router.get("/predictive-maintenance/{equipment_code}")
async def get_equipment_maintenance_prediction(equipment_code: str):
    prediction = WMSAIEngine.predict_equipment_failure(equipment_code, operating_hours=4200.0, motor_temp_c=78.5)
    return {"success": True, "maintenance_prediction": prediction}

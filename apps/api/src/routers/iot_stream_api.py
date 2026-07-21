from fastapi import APIRouter, Depends
from pydantic import BaseModel
from src.core.security import get_tenant_id
from src.services.logistics_ai_engine import LogisticsAIEngine

router = APIRouter(prefix="/iot-stream", tags=["IoT Telemetry Stream Platform"])

class ProcessTelemetrySchema(BaseModel):
    device_id: str = "IOT-SENSOR-884"
    temperature_c: float = 2.5
    shock_g: float = 0.2

@router.get("/devices")
async def get_iot_devices(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 3,
        "data": [
            {"device_id": "IOT-SENSOR-884", "type": "COLD_CHAIN_MULTI_SENSOR", "temperature_c": 2.5, "humidity_pct": 45.0, "door_open": False, "shock_g": 0.2, "speed_kmh": 78.5, "battery_pct": 98.0},
            {"device_id": "IOT-SENSOR-901", "type": "GPS_TELEMATICS_TRACKER", "temperature_c": 18.0, "humidity_pct": 52.0, "door_open": False, "shock_g": 0.1, "speed_kmh": 82.0, "battery_pct": 94.0},
            {"device_id": "IOT-SENSOR-402", "type": "HAZMAT_MONITOR", "temperature_c": 15.0, "humidity_pct": 40.0, "door_open": False, "shock_g": 0.0, "speed_kmh": 0.0, "battery_pct": 100.0}
        ]
    }

@router.post("/process-telemetry")
async def process_iot_telemetry(payload: ProcessTelemetrySchema):
    result = LogisticsAIEngine.process_iot_sensor_telemetry(payload.device_id, payload.temperature_c, payload.shock_g)
    return {"success": True, "telemetry_analysis": result}

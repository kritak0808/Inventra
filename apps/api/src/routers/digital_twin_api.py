from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id
from src.services.wms_ai_engine import WMSAIEngine

router = APIRouter(prefix="/digital-twin", tags=["Warehouse Digital Twin Canvas & Real-time Telemetry"])

@router.get("/telemetry-stream")
async def get_digital_twin_telemetry(tenant_id: str = Depends(get_tenant_id)):
    """
    Returns real-time digital twin coordinates for AGV robots, pickers, and live bin heatmaps.
    """
    telemetry = WMSAIEngine.generate_digital_twin_telemetry()
    return {
        "success": True,
        "facility_name": "Facility Central (Frankfurt Hub)",
        "telemetry": telemetry
    }

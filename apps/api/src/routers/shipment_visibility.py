from fastapi import APIRouter, Depends
from pydantic import BaseModel
import datetime
from src.core.security import get_tenant_id
from src.services.logistics_ai_engine import LogisticsAIEngine

router = APIRouter(prefix="/shipment-visibility", tags=["Shipment Visibility & Digital Proof of Delivery"])

class PredictDelaySchema(BaseModel):
    shipment_code: str
    current_lat: float
    current_lng: float
    destination_lat: float
    destination_lng: float
    speed_kmh: float

@router.get("/timeline/{shipment_code}")
async def get_shipment_timeline(shipment_code: str, tenant_id: str = Depends(get_tenant_id)):
    today = datetime.date.today().isoformat()
    return {
        "success": True,
        "shipment_code": shipment_code,
        "carrier": "Apex Global Logistics",
        "assigned_driver": "Johann Mueller",
        "container_number": "MSCU-904128",
        "timeline_milestones": [
            {"milestone": "DISPATCH_CONFIRMED", "location": "Facility West (Rotterdam)", "timestamp": f"{today}T08:00:00Z", "status": "COMPLETED"},
            {"milestone": "GEOFENCE_EXIT", "location": "Rotterdam Port Gate 4", "timestamp": f"{today}T08:45:00Z", "status": "COMPLETED"},
            {"milestone": "IN_TRANSIT_HIGHWAY_A3", "location": "Düsseldorf Corridor", "timestamp": f"{today}T12:30:00Z", "status": "DELAYED_INCIDENT"},
            {"milestone": "DESTINATION_DELIVERY", "location": "Facility Central (Frankfurt)", "timestamp": f"{today}T16:42:00Z", "status": "SCHEDULED"}
        ]
    }

@router.post("/predict-delay")
async def predict_shipment_delay(payload: PredictDelaySchema):
    prediction = LogisticsAIEngine.predict_shipment_delay(
        payload.shipment_code,
        payload.current_lat,
        payload.current_lng,
        payload.destination_lat,
        payload.destination_lng,
        payload.speed_kmh
    )
    return {"success": True, "delay_prediction": prediction}

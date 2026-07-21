from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id

router = APIRouter(prefix="/control-tower", tags=["Flagship Supply Chain Control Tower"])

@router.get("/global-telemetry")
async def get_global_control_tower_telemetry(tenant_id: str = Depends(get_tenant_id)):
    """
    Returns global control tower nodes, transit vectors, and critical alerts.
    """
    global_nodes = [
        {"id": "node-rotterdam", "name": "Port of Rotterdam Hub", "type": "PORT", "lat": 51.9244, "lng": 4.4777, "country": "Netherlands", "status": "HIGH_CONGESTION"},
        {"id": "node-hamburg", "name": "Facility North (Hamburg)", "type": "DISTRIBUTION_CENTER", "lat": 53.5511, "lng": 9.9937, "country": "Germany", "status": "OPERATIONAL"},
        {"id": "node-frankfurt", "name": "Facility Central (Frankfurt)", "type": "AIR_CARGO_HUB", "lat": 50.1109, "lng": 8.6821, "country": "Germany", "status": "OPERATIONAL"},
        {"id": "node-munich", "name": "Facility South (Munich)", "type": "MANUFACTURING_PLANT", "lat": 48.1351, "lng": 11.5820, "country": "Germany", "status": "OPERATIONAL"}
    ]

    transit_vectors = [
        {"id": "vec-1", "code": "SHP-8842", "origin": "node-rotterdam", "destination": "node-frankfurt", "current_lat": 51.2217, "current_lng": 6.7762, "mode": "ROAD", "status": "DELAYED (+42 Mins)", "carrier": "Apex Logistics"},
        {"id": "vec-2", "code": "SHP-7710", "origin": "node-hamburg", "destination": "node-munich", "current_lat": 50.8503, "current_lng": 9.2000, "mode": "INTERMODAL", "status": "ON_SCHEDULE", "carrier": "DHL Freight"}
    ]

    alerts = [
        {"id": "alt-1", "level": "CRITICAL_DELAY", "shipment": "SHP-8842", "title": "Highway A3 Congestion + Heavy Rain", "mitigation": "Rerouted driver via Highway A5 to recover 18 mins."},
        {"id": "alt-2", "level": "TEMPERATURE_SPIKE", "shipment": "SHP-9041", "title": "Cold Vault Temp Elevated (4.8°C)", "mitigation": "Refrigeration compressor auto-boosted to -18°C."}
    ]

    return {
        "success": True,
        "control_tower_status": "ONLINE_ACTIVE_STREAM",
        "global_kpis": {
            "network_otif_pct": 98.4,
            "active_transits_count": 24,
            "delayed_transits_count": 1,
            "co2_emissions_saved_tons": 42.5
        },
        "nodes": global_nodes,
        "transit_vectors": transit_vectors,
        "critical_alerts": alerts
    }

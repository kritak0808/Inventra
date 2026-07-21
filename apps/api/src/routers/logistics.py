from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from src.core.database import get_db
from src.core.security import get_tenant_id
from src.models.all_models import FleetVehicle, Shipment, ShipmentStatusEnum

router = APIRouter(prefix="/logistics", tags=["Logistics, Fleet & Transportation"])

@router.get("/fleet")
async def get_fleet(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(FleetVehicle))
    vehicles = result.scalars().all()
    return {"success": True, "count": len(vehicles), "data": vehicles}

@router.get("/shipments")
async def get_shipments(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Shipment))
    shipments = result.scalars().all()
    return {"success": True, "count": len(shipments), "data": shipments}

@router.get("/live-map-nodes")
async def get_logistics_live_nodes(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    """
    Returns logistics graph nodes (warehouses, hubs, active fleet vehicles, and transit routes)
    for the interactive enterprise map command center.
    """
    vehicles_res = await db.execute(select(FleetVehicle))
    vehicles = vehicles_res.scalars().all()
    
    shipments_res = await db.execute(select(Shipment))
    shipments = shipments_res.scalars().all()
    
    nodes = [
        {"id": "hub-1", "name": "Facility North (Hamburg)", "type": "WAREHOUSE_HUB", "lat": 53.5511, "lng": 9.9937, "status": "OPERATIONAL", "throughput": "4,200 units/day"},
        {"id": "hub-2", "name": "Facility Central (Frankfurt)", "type": "WAREHOUSE_HUB", "lat": 50.1109, "lng": 8.6821, "status": "OPERATIONAL", "throughput": "8,100 units/day"},
        {"id": "hub-3", "name": "Facility West (Rotterdam)", "type": "PORT_HUB", "lat": 51.9244, "lng": 4.4777, "status": "HIGH_CONGESTION", "throughput": "12,400 units/day"},
        {"id": "hub-4", "name": "Facility South (Munich)", "type": "WAREHOUSE_HUB", "lat": 48.1351, "lng": 11.5820, "status": "OPERATIONAL", "throughput": "5,600 units/day"},
    ]
    
    for v in vehicles:
        nodes.append({
            "id": v.id,
            "name": f"Fleet Truck {v.license_plate}",
            "type": "FLEET_VEHICLE",
            "lat": v.current_latitude or 50.8503,
            "lng": v.current_longitude or 4.3517,
            "status": v.status,
            "fuel_pct": v.fuel_level_pct,
            "capacity": f"{v.capacity_tons} tons"
        })
        
    routes = [
        {"id": "route-1", "from": "hub-3", "to": "hub-2", "status": "IN_TRANSIT", "delay_min": 42, "driver": "Johann Mueller"},
        {"id": "route-2", "from": "hub-1", "to": "hub-2", "status": "ON_TIME", "delay_min": 0, "driver": "Elena Vance"},
        {"id": "route-3", "from": "hub-2", "to": "hub-4", "status": "ON_TIME", "delay_min": 0, "driver": "Marcus Kane"}
    ]
    
    return {
        "success": True,
        "nodes": nodes,
        "routes": routes,
        "telemetry_stream_active": True
    }

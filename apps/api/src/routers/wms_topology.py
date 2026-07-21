from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from src.core.database import get_db
from src.core.security import get_tenant_id
from src.models.wms_phase3_models import WarehouseZone, WarehouseBinLocation
from src.services.wms_ai_engine import WMSAIEngine

router = APIRouter(prefix="/wms-topology", tags=["Enterprise Warehouse Network & Topology"])

@router.get("/zones")
async def get_warehouse_zones(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    return {
        "success": True,
        "count": 4,
        "data": [
            {"id": "z-1", "zone_code": "ZONE-A", "zone_name": "Fast-Moving Pick Zone (Docks)", "zone_type": "PICKING_FAST_MOVE", "target_temp_c": 20.0, "capacity_sqft": 45000.0, "occupied_pct": 84.5},
            {"id": "z-2", "zone_code": "ZONE-B", "zone_name": "High-Bay Pallet Rack Zone", "zone_type": "HIGH_BAY_RACK", "target_temp_c": 20.0, "capacity_sqft": 85000.0, "occupied_pct": 62.0},
            {"id": "z-3", "zone_code": "ZONE-COLD", "zone_name": "Cold Storage Deep Vault", "zone_type": "COLD_STORAGE", "target_temp_c": -18.0, "capacity_sqft": 25000.0, "occupied_pct": 45.0},
            {"id": "z-4", "zone_code": "ZONE-HAZ", "zone_name": "Hazardous & Chemical Cell", "zone_type": "HAZARDOUS_MAT", "target_temp_c": 15.0, "capacity_sqft": 15000.0, "occupied_pct": 30.0}
        ]
    }

@router.get("/bins")
async def get_warehouse_bins(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    return {
        "success": True,
        "count": 4,
        "data": [
            {"bin_code": "A04-R12-C-01", "zone": "ZONE-A", "is_occupied": True, "weight_kg": 450.0, "sku": "SKU-ELEC-904", "quantity": 350, "velocity_class": "A"},
            {"bin_code": "B01-R02-A-04", "zone": "ZONE-B", "is_occupied": True, "weight_kg": 612.0, "sku": "SKU-AUTO-402", "quantity": 18, "velocity_class": "A"},
            {"bin_code": "C10-R08-D-02", "zone": "ZONE-B", "is_occupied": True, "weight_kg": 102.0, "sku": "SKU-RAW-110", "quantity": 1200, "velocity_class": "B"},
            {"bin_code": "A01-R01-A-01", "zone": "ZONE-A", "is_occupied": False, "weight_kg": 0.0, "sku": None, "quantity": 0, "velocity_class": "A"}
        ]
    }

@router.get("/slotting-optimization")
async def get_slotting_recommendations(tenant_id: str = Depends(get_tenant_id)):
    sample_skus = [
        {"sku": "SKU-ELEC-904", "picks_last_30d": 1420, "demand_std_dev": 8.0},
        {"sku": "SKU-AUTO-402", "picks_last_30d": 890, "demand_std_dev": 12.0},
        {"sku": "SKU-RAW-110", "picks_last_30d": 140, "demand_std_dev": 25.0}
    ]
    analysis = WMSAIEngine.calculate_abc_xyz_slotting(sample_skus)
    return {"success": True, "slotting_analysis": analysis}

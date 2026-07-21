import asyncio
import sys
import os

sys.path.insert(0, os.path.abspath("apps/api"))

from src.main import app
from src.core.database import engine, Base
from src.models import wms_phase3_models
from src.services.wms_ai_engine import WMSAIEngine

async def test_phase3():
    print(f"Testing {app.title} Phase 3 Backend...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("Phase 3 WMS & Digital Twin Database schemas created successfully!")

    # Test Dynamic Slotting
    skus = [
        {"sku": "SKU-ELEC-904", "picks_last_30d": 1420},
        {"sku": "SKU-AUTO-402", "picks_last_30d": 890},
        {"sku": "SKU-RAW-110", "picks_last_30d": 140}
    ]
    slotting = WMSAIEngine.calculate_abc_xyz_slotting(skus)
    print("Dynamic Slotting Result (SKUs Analyzed):", slotting["skus_analyzed"])

    # Test Pick Route Optimization (TSP)
    route_res = WMSAIEngine.optimize_pick_route([])
    print("Pick Route TSP Result (Meters Saved):", route_res["meters_saved"])

    # Test Digital Twin Telemetry Stream
    twin_res = WMSAIEngine.generate_digital_twin_telemetry()
    print("Digital Twin Status:", twin_res["digital_twin_status"], "Robots:", len(twin_res["agv_robots"]))

if __name__ == "__main__":
    asyncio.run(test_phase3())

import asyncio
import sys
import os

sys.path.insert(0, os.path.abspath("apps/api"))

from src.main import app
from src.core.database import engine, Base
from src.models import logistics_phase4_models
from src.services.logistics_ai_engine import LogisticsAIEngine

async def test_phase4():
    print(f"Testing {app.title} Phase 4 Backend...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("Phase 4 Logistics & Control Tower Database schemas created successfully!")

    # Test ETA & Delay Prediction
    delay_res = LogisticsAIEngine.predict_shipment_delay(
        "SHP-8842", current_lat=51.2217, current_lng=6.7762, destination_lat=50.1109, destination_lng=8.6821, speed_kmh=42.0
    )
    print("Delay Prediction Result (Drift Mins):", delay_res["delay_prediction_minutes"], "Risk:", delay_res["risk_category"])

    # Test Multi-Modal Carbon Route Optimizer
    route_res = LogisticsAIEngine.optimize_multimodal_route("Port of Rotterdam", "Frankfurt Hub", total_weight_tons=18.5)
    print("Multi-modal Carbon Savings:", route_res["co2_savings_kg"], "kg CO2 saved!")

    # Test Logistics Natural Language Query
    nl_res = LogisticsAIEngine.process_logistics_nl_query("Why is shipment SH-8842 delayed?")
    print("Logistics NL Query Intent:", nl_res["intent"], "Reason:", nl_res["reason"])

if __name__ == "__main__":
    asyncio.run(test_phase4())

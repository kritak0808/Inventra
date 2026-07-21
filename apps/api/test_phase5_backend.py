import asyncio
import sys
import os

sys.path.insert(0, os.path.abspath("apps/api"))

from src.main import app
from src.core.database import engine, Base
from src.models import executive_phase5_models
from src.services.executive_ai_engine import ExecutiveAIEngine

async def test_phase5():
    print(f"Testing {app.title} Phase 5 Backend...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("Phase 5 Executive Intelligence Database schemas created successfully!")

    # Test Global Health Score
    health_res = ExecutiveAIEngine.calculate_global_health_score()
    print("Global Supply Chain Health Score:", health_res["global_health_score"], "Status:", health_res["status"])

    # Test What-If Digital Scenario Simulator
    sim_res = ExecutiveAIEngine.simulate_what_if_disruption("Port of Rotterdam Closure", duration_days=14)
    print("Scenario Sim Result (Revenue Loss):", sim_res["financial_impact"]["projected_revenue_loss_usd"])

    # Test Executive Natural Language Query
    nl_res = ExecutiveAIEngine.process_executive_nl_query("What if Rotterdam port closes for 14 days?")
    print("Executive NL Query Intent:", nl_res["intent"], "Summary:", nl_res["summary"])

if __name__ == "__main__":
    asyncio.run(test_phase5())

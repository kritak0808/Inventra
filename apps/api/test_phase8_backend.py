import asyncio
import sys
import os

sys.path.insert(0, os.path.abspath("apps/api"))

from src.main import app
from src.core.database import engine, Base
from src.models import saas_phase8_models
from src.services.saas_ai_engine import SaasAIEngine

async def test_phase8():
    print(f"Testing {app.title} Phase 8 Backend...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("Phase 8 Commercial SaaS Platform Database schemas created successfully!")

    # Test SaaS MRR Revenue Engine
    mrr_res = SaasAIEngine.calculate_saas_mrr_metrics()
    print("SaaS MRR:", mrr_res["mrr_usd"], "USD | ARR:", mrr_res["arr_usd"], "USD | NRR:", mrr_res["net_revenue_retention_pct"], "%")

    # Test Release Readiness Evaluator
    release_res = SaasAIEngine.evaluate_release_readiness()
    print("Release Candidate Tag:", release_res["version_tag"], "| Readiness Score:", release_res["release_readiness_score_pct"], "% Status:", release_res["status"])

    # Test Architecture Diagram Generator
    diagram = SaasAIEngine.generate_architecture_diagram()
    print("Architecture Diagram Generated (Lines):", len(diagram.split("\n")))

if __name__ == "__main__":
    asyncio.run(test_phase8())

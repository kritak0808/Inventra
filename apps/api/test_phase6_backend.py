import asyncio
import sys
import os

sys.path.insert(0, os.path.abspath("apps/api"))

from src.main import app
from src.core.database import engine, Base
from src.models import platform_phase6_models
from src.services.platform_ai_engine import PlatformAIEngine

async def test_phase6():
    print(f"Testing {app.title} Phase 6 Backend...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("Phase 6 Enterprise Integration Platform Database schemas created successfully!")

    # Test Natural Language Workflow Builder
    wf_res = PlatformAIEngine.generate_workflow_from_prompt("When PO is approved over $50k, post a Slack message and sync to SAP")
    print("Generated Workflow Title:", wf_res["workflow_title"], "Confidence:", wf_res["ai_confidence_pct"])

    # Test Universal Semantic Search
    search_res = PlatformAIEngine.execute_universal_semantic_search("Quantum Microcontroller")
    print("Universal Search Total Matches:", search_res["total_matches"], "Top Match:", search_res["results"][0]["title"])

    # Test API Key Generation
    key_res = PlatformAIEngine.generate_api_key("Production ERP Key")
    print("Generated API Key Masked:", key_res["masked_key"], "Limit:", key_res["rate_limit_per_min"])

if __name__ == "__main__":
    asyncio.run(test_phase6())

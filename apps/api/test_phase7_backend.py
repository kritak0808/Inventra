import asyncio
import sys
import os

sys.path.insert(0, os.path.abspath("apps/api"))

from src.main import app
from src.core.database import engine, Base
from src.models import ops_phase7_models
from src.services.ops_ai_engine import OperationsAIEngine

async def test_phase7():
    print(f"Testing {app.title} Phase 7 Backend...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("Phase 7 Enterprise Platform Operations Database schemas created successfully!")

    # Test Observability Health
    obs_res = OperationsAIEngine.calculate_observability_health()
    print("System Uptime:", obs_res["overall_system_uptime_pct"], "% | API p95 Latency:", obs_res["api_p95_latency_ms"], "ms")

    # Test SOC Security Threat Audit
    soc_res = OperationsAIEngine.audit_security_soc_threats()
    print("Security Threat Level:", soc_res["threat_level"], "| Blocked IPs:", soc_res["blocked_ip_count"])

    # Test Compliance Scorecard
    comp_res = OperationsAIEngine.calculate_compliance_score()
    print("Overall Compliance Score:", comp_res["overall_compliance_score_pct"], "% | SOC2 Status:", comp_res["soc2_type_ii_status"])

    # Test LLMOps Usage
    llm_res = OperationsAIEngine.calculate_llmops_usage()
    print("LLMOps Total Prompts:", llm_res["total_prompts_processed_24h"], "| AI Cost 24h:", llm_res["total_ai_cost_usd"], "USD")

if __name__ == "__main__":
    asyncio.run(test_phase7())

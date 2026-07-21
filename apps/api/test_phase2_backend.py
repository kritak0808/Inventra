import asyncio
import sys
import os

sys.path.insert(0, os.path.abspath("apps/api"))

from src.main import app
from src.core.database import engine, Base, AsyncSessionLocal
from src.models import procurement_phase2_models
from src.services.procurement_ai_engine import ProcurementAIEngine

async def test_phase2():
    print(f"Testing {app.title} Phase 2 Backend...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("Phase 2 Database schemas created successfully!")

    # Test Strategic Sourcing evaluation
    bids = [
        {"supplier_name": "Apex Global Logistics", "total_bid_amount": 1220000.0, "technical_score": 96.0},
        {"supplier_name": "Quantum Microtech", "total_bid_amount": 1180000.0, "technical_score": 88.0}
    ]
    eval_res = ProcurementAIEngine.evaluate_sourcing_bids(bids)
    print("Sourcing Bid Evaluation Result:", eval_res["recommended_award"])

    # Test Contract NLP Clause Parser
    contract_text = "Master Supply Agreement. Limitation of liability is capped at $1,000,000. Auto-renewal clause active."
    contract_res = ProcurementAIEngine.analyze_contract_clauses(contract_text)
    print("Contract Clause Analysis Result Score:", contract_res["overall_clause_risk_score"])

    # Test Procurement NL Query
    nl_res = ProcurementAIEngine.process_procurement_nl_query("Show contracts expiring next month")
    print("Procurement NL Query Intent:", nl_res["intent"], "Matched:", nl_res["matched_count"])

if __name__ == "__main__":
    asyncio.run(test_phase2())

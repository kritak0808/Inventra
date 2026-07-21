from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import datetime

from src.core.database import get_db
from src.core.security import get_tenant_id
from src.models.procurement_phase2_models import ContractAgreement, ContractClause, ContractStatusEnum
from src.services.procurement_ai_engine import ProcurementAIEngine

router = APIRouter(prefix="/contracts", tags=["Contract Lifecycle Management (CLM)"])

class SummarizeContractSchema(BaseModel):
    contract_text: str

@router.get("/agreements")
async def get_contracts(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(ContractAgreement))
    contracts = result.scalars().all()
    if not contracts:
        today = datetime.date.today()
        return {
            "success": True,
            "count": 3,
            "data": [
                {
                    "id": "ctr-101",
                    "contract_number": "CTR-2025-882",
                    "title": "Global Semiconductor Master Supply Agreement",
                    "supplier_name": "Quantum Microtech International",
                    "contract_type": "MASTER_SERVICE_AGREEMENT",
                    "status": "RENEWAL_DUE",
                    "total_value": 4500000.00,
                    "effective_date": "2025-01-01",
                    "expiration_date": (today + datetime.timedelta(days=39)).isoformat(),
                    "auto_renew": True,
                    "ai_clause_risk_score": 38.5,
                    "risk_level": "MEDIUM_RISK",
                    "days_remaining": 39
                },
                {
                    "id": "ctr-102",
                    "contract_number": "CTR-2024-104",
                    "title": "Logistics & Warehousing Hub SLA",
                    "supplier_name": "Apex Global Logistics",
                    "contract_type": "BLANKET_ORDER",
                    "status": "ACTIVE",
                    "total_value": 2800000.00,
                    "effective_date": "2024-06-01",
                    "expiration_date": (today + datetime.timedelta(days=180)).isoformat(),
                    "auto_renew": False,
                    "ai_clause_risk_score": 8.2,
                    "risk_level": "LOW_RISK",
                    "days_remaining": 180
                },
                {
                    "id": "ctr-103",
                    "contract_number": "CTR-2026-004",
                    "title": "Cobalt Raw Material Supply Master Contract",
                    "supplier_name": "Nexus High-Tech Solutions",
                    "contract_type": "MASTER_SERVICE_AGREEMENT",
                    "status": "ACTIVE",
                    "total_value": 1500000.00,
                    "effective_date": "2026-02-01",
                    "expiration_date": (today + datetime.timedelta(days=365)).isoformat(),
                    "auto_renew": True,
                    "ai_clause_risk_score": 12.0,
                    "risk_level": "LOW_RISK",
                    "days_remaining": 365
                }
            ]
        }
    return {"success": True, "count": len(contracts), "data": contracts}

@router.post("/analyze")
async def analyze_contract_text(payload: SummarizeContractSchema):
    analysis = ProcurementAIEngine.analyze_contract_clauses(payload.contract_text)
    return {
        "success": True,
        "analysis": analysis
    }

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from src.core.security import get_tenant_id
from src.services.executive_ai_engine import ExecutiveAIEngine

router = APIRouter(prefix="/scenario-simulator", tags=["Digital Scenario Simulator (What-If Engine)"])

class RunSimulationSchema(BaseModel):
    disruption_type: str = "Port of Rotterdam Closure"
    duration_days: int = 14
    severity_pct: float = 50.0

@router.post("/run")
async def run_scenario_simulation(payload: RunSimulationSchema):
    result = ExecutiveAIEngine.simulate_what_if_disruption(
        payload.disruption_type,
        payload.duration_days,
        payload.severity_pct
    )
    return {"success": True, "simulation": result}

from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id

router = APIRouter(prefix="/risk-esg", tags=["Enterprise Risk Center & ESG Sustainability"])

@router.get("/risk-heatmap")
async def get_risk_heatmap(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 3,
        "data": [
            {"region": "APAC - Singapore Strait", "category": "PORT_CONGESTION", "score": 38.5, "level": "MEDIUM_RISK", "mitigation": "Shift 20% freight allocation to Malacca overland corridor."},
            {"region": "EU - Rotterdam Hub", "category": "WEATHER_STORM", "score": 42.0, "level": "MEDIUM_RISK", "mitigation": "Reroute trucks via Highway A5 bypass."},
            {"region": "US - Long Beach Terminal", "category": "LABOR_STRIKE", "score": 68.0, "level": "HIGH_RISK", "mitigation": "Pre-stage inventory in Oakland distribution hub."}
        ]
    }

@router.get("/carbon-scopes")
async def get_carbon_emissions(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "carbon_emissions": {
            "period": "2026-Q2",
            "scope_1_direct_tons": 125.0,
            "scope_2_electricity_tons": 85.0,
            "scope_3_supply_chain_tons": 340.0,
            "total_co2_tons": 550.0,
            "co2_reduction_vs_last_quarter_pct": -8.4
        }
    }

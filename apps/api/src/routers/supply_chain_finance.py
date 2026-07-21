from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id

router = APIRouter(prefix="/supply-chain-finance", tags=["Supply Chain Finance & Cost-to-Serve"])

@router.get("/cost-to-serve")
async def get_cost_to_serve_analytics(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 2,
        "data": [
            {
                "category": "Microelectronics & ICs",
                "procurement_cost": 12450000.0,
                "transport_cost": 2100000.0,
                "warehousing_cost": 850000.0,
                "total_cost_to_serve": 15400000.0,
                "gross_margin_pct": 24.5
            },
            {
                "category": "Automotive Powertrain",
                "procurement_cost": 8900000.0,
                "transport_cost": 1400000.0,
                "warehousing_cost": 620000.0,
                "total_cost_to_serve": 10920000.0,
                "gross_margin_pct": 21.8
            }
        ]
    }

@router.get("/working-capital")
async def get_working_capital_metrics(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "working_capital": {
            "days_inventory_outstanding_dio": 28.5,
            "days_sales_outstanding_dso": 34.0,
            "days_payable_outstanding_dpo": 45.0,
            "cash_conversion_cycle_days": 17.5
        }
    }

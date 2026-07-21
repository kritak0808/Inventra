from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from src.core.database import get_db
from src.core.security import get_tenant_id
from src.models.all_models import Product
from src.services.ai_engine import InventraAIEngine

router = APIRouter(prefix="/forecasting", tags=["Demand Forecasting & AI Analytics"])

@router.get("/demand/{sku}")
async def get_sku_demand_forecast(
    sku: str,
    days: int = Query(30, ge=7, le=180),
    tenant_id: str = Depends(get_tenant_id),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Product).where(Product.sku == sku))
    prod = result.scalars().first()
    
    historical = [140, 155, 160, 148, 175, 180, 165, 190, 205, 210, 195, 230]
    forecast = InventraAIEngine.forecast_demand_prophet_xgboost(sku, historical, days)
    
    stockout_eval = None
    if prod:
        stockout_eval = InventraAIEngine.evaluate_stockout_risk(
            quantity_on_hand=150.0,
            safety_stock=prod.safety_stock,
            reorder_point=prod.reorder_point,
            predicted_daily_demand=forecast["daily_average"],
            lead_time_days=prod.lead_time_days
        )
        
    return {
        "success": True,
        "product_sku": sku,
        "product_name": prod.name if prod else sku,
        "forecast": forecast,
        "stockout_evaluation": stockout_eval
    }

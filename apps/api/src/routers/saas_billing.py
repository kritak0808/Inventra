from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id
from src.services.saas_ai_engine import SaasAIEngine

router = APIRouter(prefix="/saas-billing", tags=["Commercial SaaS Subscriptions & Stripe Billing"])

@router.get("/metrics")
async def get_saas_mrr_metrics(tenant_id: str = Depends(get_tenant_id)):
    mrr = SaasAIEngine.calculate_saas_mrr_metrics()
    return {"success": True, "mrr_data": mrr}

@router.get("/subscription")
async def get_tenant_subscription(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "subscription": {
            "plan_tier": "ENTERPRISE",
            "monthly_price_usd": 14500.00,
            "allocated_seats": 250,
            "used_seats": 142,
            "billing_status": "ACTIVE",
            "renews_at": "2026-08-01T00:00:00Z"
        }
    }

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from src.core.security import get_tenant_id

router = APIRouter(prefix="/webhooks-api", tags=["Webhook Subscription Platform"])

class CreateWebhookSchema(BaseModel):
    target_url: str
    subscribed_event: str

@router.get("/subscriptions")
async def get_webhook_subscriptions(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 2,
        "data": [
            {"id": "wh-1", "target_url": "https://hooks.slack.com/services/T00/B00/X00", "subscribed_event": "inventra.po.approved", "status": "ACTIVE", "successful_deliveries": 1240},
            {"id": "wh-2", "target_url": "https://api.sap.com/webhook/v1/po-receiver", "subscribed_event": "inventra.po.approved", "status": "ACTIVE", "successful_deliveries": 890}
        ]
    }

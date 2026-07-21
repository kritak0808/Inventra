from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id

router = APIRouter(prefix="/marketplace-api", tags=["Enterprise App & Connector Marketplace"])

@router.get("/apps")
async def get_marketplace_apps(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 4,
        "data": [
            {"id": "app-1", "app_code": "SAP-S4HANA-CONN", "name": "SAP S/4HANA ERP Connector", "category": "CONNECTOR", "rating": 4.9, "installs": 1240, "is_installed": True},
            {"id": "app-2", "app_code": "ORACLE-PROC-CONN", "name": "Oracle Procurement Cloud Sync", "category": "CONNECTOR", "rating": 4.8, "installs": 890, "is_installed": True},
            {"id": "app-3", "app_code": "SHOPIFY-PLUS-SYNC", "name": "Shopify Plus E-Commerce Sync", "category": "CONNECTOR", "rating": 4.9, "installs": 2100, "is_installed": True},
            {"id": "app-4", "app_code": "SLACK-BOT-NOTIFIER", "name": "Slack Procurement Bot Notifier", "category": "COMMUNICATION", "rating": 5.0, "installs": 3400, "is_installed": True}
        ]
    }

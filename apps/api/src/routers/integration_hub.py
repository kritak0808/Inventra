from fastapi import APIRouter, Depends
from src.core.security import get_tenant_id

router = APIRouter(prefix="/integration-hub", tags=["Enterprise Integration Hub & Connectors"])

@router.get("/connectors")
async def get_integration_connectors(tenant_id: str = Depends(get_tenant_id)):
    return {
        "success": True,
        "count": 6,
        "data": [
            {"id": "conn-1", "connector_code": "SAP-S4HANA", "name": "SAP S/4HANA ERP", "type": "ERP_SAP", "auth": "OAUTH2", "status": "CONNECTED", "health": "99.9% HEALTHY", "last_sync": "2026-07-22T02:10:00Z"},
            {"id": "conn-2", "connector_code": "ORACLE-FUSION", "name": "Oracle Procurement Cloud", "type": "ERP_ORACLE", "auth": "OAUTH2", "status": "CONNECTED", "health": "99.9% HEALTHY", "last_sync": "2026-07-22T02:08:00Z"},
            {"id": "conn-3", "connector_code": "SALESFORCE", "name": "Salesforce CRM", "type": "CRM_SALESFORCE", "auth": "OAUTH2", "status": "CONNECTED", "health": "100% HEALTHY", "last_sync": "2026-07-22T02:12:00Z"},
            {"id": "conn-4", "connector_code": "SHOPIFY", "name": "Shopify Plus E-Commerce", "type": "ECOMMERCE_SHOPIFY", "auth": "API_KEY", "status": "CONNECTED", "health": "99.8% HEALTHY", "last_sync": "2026-07-22T02:11:00Z"},
            {"id": "conn-5", "connector_code": "SLACK", "name": "Slack Enterprise Grid", "type": "COMMUNICATION_SLACK", "auth": "OAUTH2", "status": "CONNECTED", "health": "100% HEALTHY", "last_sync": "2026-07-22T02:12:00Z"},
            {"id": "conn-6", "connector_code": "SFTP-STORAGE", "name": "Secure SFTP Document Hub", "type": "STORAGE_SFTP", "auth": "SSH_KEY", "status": "CONNECTED", "health": "99.9% HEALTHY", "last_sync": "2026-07-22T02:05:00Z"}
        ]
    }

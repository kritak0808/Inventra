from sqlalchemy import String, Float, Integer, Boolean, ForeignKey, Text, DateTime, Enum, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
import enum
import datetime
from src.core.database import TenantAwareModel

# ==================== PHASE 6 PLATFORM ENUMS ====================

class ConnectorTypeEnum(str, enum.Enum):
    ERP_SAP = "ERP_SAP"
    ERP_ORACLE = "ERP_ORACLE"
    ERP_MS_DYNAMICS = "ERP_MS_DYNAMICS"
    CRM_SALESFORCE = "CRM_SALESFORCE"
    ECOMMERCE_SHOPIFY = "ECOMMERCE_SHOPIFY"
    PAYMENT_STRIPE = "PAYMENT_STRIPE"
    LOGISTICS_FEDEX = "LOGISTICS_FEDEX"
    COMMUNICATION_SLACK = "COMMUNICATION_SLACK"
    COMMUNICATION_TEAMS = "COMMUNICATION_TEAMS"
    STORAGE_SFTP = "STORAGE_SFTP"
    WEBHOOK_GENERIC = "WEBHOOK_GENERIC"

class WorkflowStatusEnum(str, enum.Enum):
    ACTIVE = "ACTIVE"
    PAUSED = "PAUSED"
    DRAFT = "DRAFT"
    DEPRECATED = "DEPRECATED"

# ==================== 1. INTEGRATION HUB & CONNECTORS ====================

class IntegrationConnector(TenantAwareModel):
    __tablename__ = "integration_connectors"
    connector_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False) # e.g. SAP-S4HANA
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    connector_type: Mapped[ConnectorTypeEnum] = mapped_column(String(50), default=ConnectorTypeEnum.ERP_SAP)
    auth_type: Mapped[str] = mapped_column(String(50), default="OAUTH2")
    is_connected: Mapped[bool] = mapped_column(Boolean, default=True)
    health_status: Mapped[str] = mapped_column(String(50), default="HEALTHY_99_9")
    last_sync_timestamp: Mapped[datetime.datetime] = mapped_column(DateTime, default=datetime.datetime.utcnow)

class ConnectionCredential(TenantAwareModel):
    __tablename__ = "connection_credentials"
    connector_id: Mapped[str] = mapped_column(String(36), ForeignKey("integration_connectors.id"), nullable=False)
    endpoint_url: Mapped[str] = mapped_column(String(255), nullable=False)
    client_id: Mapped[str] = mapped_column(String(100), nullable=True)
    encrypted_secret: Mapped[str] = mapped_column(String(255), nullable=True)

# ==================== 2. WORKFLOW AUTOMATION ENGINE ====================

class WorkflowDefinition(TenantAwareModel):
    __tablename__ = "workflow_definitions"
    workflow_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    status: Mapped[WorkflowStatusEnum] = mapped_column(String(50), default=WorkflowStatusEnum.ACTIVE)
    trigger_event: Mapped[str] = mapped_column(String(100), nullable=False) # e.g. PO_APPROVED
    version: Mapped[int] = mapped_column(Integer, default=1)
    execution_count: Mapped[int] = mapped_column(Integer, default=1420)

class WorkflowExecutionLog(TenantAwareModel):
    __tablename__ = "workflow_execution_logs"
    workflow_id: Mapped[str] = mapped_column(String(36), ForeignKey("workflow_definitions.id"), nullable=False)
    execution_id: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    status: Mapped[str] = mapped_column(String(50), default="SUCCESS")
    duration_ms: Mapped[int] = mapped_column(Integer, default=120)

# ==================== 3. EVENT BUS & WEBHOOKS ====================

class EventBusTopic(TenantAwareModel):
    __tablename__ = "event_bus_topics"
    topic_name: Mapped[str] = mapped_column(String(100), unique=True, nullable=False) # e.g. inventra.events.po.approved
    events_published_total: Mapped[int] = mapped_column(Integer, default=45000)

class DeadLetterQueueEntry(TenantAwareModel):
    __tablename__ = "dead_letter_queue_entries"
    topic_name: Mapped[str] = mapped_column(String(100), nullable=False)
    payload_json: Mapped[str] = mapped_column(Text, nullable=False)
    failure_reason: Mapped[str] = mapped_column(Text, nullable=False)
    retry_count: Mapped[int] = mapped_column(Integer, default=3)

class WebhookSubscription(TenantAwareModel):
    __tablename__ = "webhook_subscriptions"
    target_url: Mapped[str] = mapped_column(String(255), nullable=False)
    subscribed_event: Mapped[str] = mapped_column(String(100), nullable=False)
    secret_token: Mapped[str] = mapped_column(String(100), nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

# ==================== 4. DEVELOPER PLATFORM & API KEYS ====================

class ApiKeyRegistry(TenantAwareModel):
    __tablename__ = "api_key_registries"
    key_name: Mapped[str] = mapped_column(String(100), nullable=False)
    api_key_hash: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    masked_key: Mapped[str] = mapped_column(String(50), nullable=False) # e.g. inv_live_8f...9a
    rate_limit_per_min: Mapped[int] = mapped_column(Integer, default=1000)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

class EnterpriseDocument(TenantAwareModel):
    __tablename__ = "enterprise_documents"
    document_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    doc_type: Mapped[str] = mapped_column(String(50), nullable=False) # PO, INVOICE, CONTRACT, BOL, POD
    file_path: Mapped[str] = mapped_column(String(255), nullable=False)
    ocr_extracted_text: Mapped[str] = mapped_column(Text, nullable=True)

class UniversalSearchIndex(TenantAwareModel):
    __tablename__ = "universal_search_indices"
    entity_type: Mapped[str] = mapped_column(String(50), index=True, nullable=False) # SKU, SUPPLIER, PO, SHIPMENT
    entity_code: Mapped[str] = mapped_column(String(100), index=True, nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    searchable_content: Mapped[str] = mapped_column(Text, nullable=False)

from sqlalchemy import String, Float, Integer, Boolean, ForeignKey, Text, DateTime, Enum, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
import enum
import datetime
from src.core.database import TenantAwareModel

# ==================== PHASE 7 OPS ENUMS ====================

class IncidentSeverityEnum(str, enum.Enum):
    P1_CRITICAL = "P1_CRITICAL"
    P2_MAJOR = "P2_MAJOR"
    P3_MINOR = "P3_MINOR"

class ThreatSeverityEnum(str, enum.Enum):
    CRITICAL = "CRITICAL"
    HIGH = "HIGH"
    MEDIUM = "MEDIUM"
    LOW = "LOW"

# ==================== 1. OBSERVABILITY & SYSTEM METRICS ====================

class PlatformSystemMetric(TenantAwareModel):
    __tablename__ = "platform_system_metrics"
    metric_name: Mapped[str] = mapped_column(String(100), nullable=False) # e.g. api_p95_latency_ms
    value: Mapped[float] = mapped_column(Float, default=42.5)
    unit: Mapped[str] = mapped_column(String(20), default="ms")

class TraceSpanLog(TenantAwareModel):
    __tablename__ = "trace_span_logs"
    trace_id: Mapped[str] = mapped_column(String(50), index=True, nullable=False)
    span_name: Mapped[str] = mapped_column(String(100), nullable=False)
    duration_ms: Mapped[float] = mapped_column(Float, default=14.2)
    http_status: Mapped[int] = mapped_column(Integer, default=200)

# ==================== 2. SECURITY OPERATIONS (SOC) & IAM ====================

class SecurityThreatAlert(TenantAwareModel):
    __tablename__ = "security_threat_alerts"
    alert_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    severity: Mapped[ThreatSeverityEnum] = mapped_column(String(50), default=ThreatSeverityEnum.MEDIUM)
    source_ip: Mapped[str] = mapped_column(String(50), nullable=False)
    is_mitigated: Mapped[bool] = mapped_column(Boolean, default=True)

class SsoIdpIntegration(TenantAwareModel):
    __tablename__ = "sso_idp_integrations"
    idp_name: Mapped[str] = mapped_column(String(100), nullable=False) # e.g. Azure AD / Okta
    protocol: Mapped[str] = mapped_column(String(50), default="SAML_2_0")
    entity_id: Mapped[str] = mapped_column(String(255), nullable=False)
    is_enabled: Mapped[bool] = mapped_column(Boolean, default=True)

# ==================== 3. SECRETS & COMPLIANCE ====================

class SecretVaultEntry(TenantAwareModel):
    __tablename__ = "secret_vault_entries"
    secret_key_name: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    encrypted_value: Mapped[str] = mapped_column(String(255), nullable=False)
    last_rotated_at: Mapped[datetime.datetime] = mapped_column(DateTime, default=datetime.datetime.utcnow)

class ComplianceFrameworkRule(TenantAwareModel):
    __tablename__ = "compliance_framework_rules"
    framework: Mapped[str] = mapped_column(String(50), nullable=False) # SOC2, ISO27001, GDPR
    rule_code: Mapped[str] = mapped_column(String(50), nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    compliance_pct: Mapped[float] = mapped_column(Float, default=98.5)

# ==================== 4. DISASTER RECOVERY & INCIDENTS ====================

class BackupSnapshotJob(TenantAwareModel):
    __tablename__ = "backup_snapshot_jobs"
    snapshot_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    size_gb: Mapped[float] = mapped_column(Float, default=42.5)
    rpo_minutes: Mapped[int] = mapped_column(Integer, default=5)
    rto_minutes: Mapped[int] = mapped_column(Integer, default=15)
    status: Mapped[str] = mapped_column(String(50), default="SUCCESS_VERIFIED")

class SystemIncidentEntry(TenantAwareModel):
    __tablename__ = "system_incident_entries"
    incident_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    severity: Mapped[IncidentSeverityEnum] = mapped_column(String(50), default=IncidentSeverityEnum.P3_MINOR)
    status: Mapped[str] = mapped_column(String(50), default="RESOLVED")

# ==================== 5. PLATFORM ADMIN & LLMOPS ====================

class GlobalFeatureFlag(TenantAwareModel):
    __tablename__ = "global_feature_flags"
    flag_key: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    is_enabled: Mapped[bool] = mapped_column(Boolean, default=True)

class LlmPromptUsageLog(TenantAwareModel):
    __tablename__ = "llm_prompt_usage_logs"
    model_name: Mapped[str] = mapped_column(String(100), default="gpt-4o")
    prompt_tokens: Mapped[int] = mapped_column(Integer, default=450)
    completion_tokens: Mapped[int] = mapped_column(Integer, default=120)
    cost_usd: Mapped[float] = mapped_column(Float, default=0.0028)

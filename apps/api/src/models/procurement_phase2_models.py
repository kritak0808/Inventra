from sqlalchemy import String, Float, Integer, Boolean, ForeignKey, Text, DateTime, Enum, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
import enum
import datetime
from src.core.database import TenantAwareModel

# ==================== PHASE 2 ENUMS ====================

class SourcingEventTypeEnum(str, enum.Enum):
    RFI = "RFI"
    RFQ = "RFQ"
    RFP = "RFP"

class SourcingEventStatusEnum(str, enum.Enum):
    DRAFT = "DRAFT"
    PUBLISHED = "PUBLISHED"
    EVALUATION = "EVALUATION"
    AWARDED = "AWARDED"
    CANCELLED = "CANCELLED"

class PRStatusEnum(str, enum.Enum):
    DRAFT = "DRAFT"
    SUBMITTED = "SUBMITTED"
    APPROVED = "APPROVED"
    REJECTED = "REJECTED"
    CANCELLED = "CANCELLED"
    CLOSED = "CLOSED"

class ContractStatusEnum(str, enum.Enum):
    DRAFT = "DRAFT"
    UNDER_REVIEW = "UNDER_REVIEW"
    ACTIVE = "ACTIVE"
    RENEWAL_DUE = "RENEWAL_DUE"
    EXPIRED = "EXPIRED"
    TERMINATED = "TERMINATED"

class InvoiceStatusEnum(str, enum.Enum):
    UPLOADED = "UPLOADED"
    OCR_PROCESSING = "OCR_PROCESSING"
    PENDING_MATCH = "PENDING_MATCH"
    EXCEPTION_HOLD = "EXCEPTION_HOLD"
    APPROVED_FOR_PAYMENT = "APPROVED_FOR_PAYMENT"
    PAID = "PAID"
    REJECTED = "REJECTED"

class ExceptionTypeEnum(str, enum.Enum):
    PRICE_MISMATCH = "PRICE_MISMATCH"
    QTY_DISCREPANCY = "QTY_DISCREPANCY"
    DUPLICATE_INVOICE = "DUPLICATE_INVOICE"
    UNAUTHORIZED_PO = "UNAUTHORIZED_PO"
    TAX_MISMATCH = "TAX_MISMATCH"

# ==================== 1. SUPPLIER 360 & VRM ====================

class SupplierContact(TenantAwareModel):
    __tablename__ = "supplier_contacts"
    supplier_id: Mapped[str] = mapped_column(String(36), ForeignKey("suppliers.id"), nullable=False)
    first_name: Mapped[str] = mapped_column(String(100), nullable=False)
    last_name: Mapped[str] = mapped_column(String(100), nullable=False)
    title: Mapped[str] = mapped_column(String(100), nullable=True)
    email: Mapped[str] = mapped_column(String(255), nullable=False)
    phone: Mapped[str] = mapped_column(String(50), nullable=True)
    is_primary: Mapped[bool] = mapped_column(Boolean, default=False)

class SupplierLocation(TenantAwareModel):
    __tablename__ = "supplier_locations"
    supplier_id: Mapped[str] = mapped_column(String(36), ForeignKey("suppliers.id"), nullable=False)
    location_name: Mapped[str] = mapped_column(String(100), nullable=False) # e.g. HQ, Plant #2
    address_line1: Mapped[str] = mapped_column(String(255), nullable=False)
    city: Mapped[str] = mapped_column(String(100), nullable=False)
    country: Mapped[str] = mapped_column(String(100), nullable=False)
    postal_code: Mapped[str] = mapped_column(String(20), nullable=True)
    is_headquarters: Mapped[bool] = mapped_column(Boolean, default=False)

class SupplierTaxDetail(TenantAwareModel):
    __tablename__ = "supplier_tax_details"
    supplier_id: Mapped[str] = mapped_column(String(36), ForeignKey("suppliers.id"), nullable=False)
    tax_id_number: Mapped[str] = mapped_column(String(100), nullable=False)
    vat_number: Mapped[str] = mapped_column(String(100), nullable=True)
    w9_form_on_file: Mapped[bool] = mapped_column(Boolean, default=True)

class SupplierBankAccount(TenantAwareModel):
    __tablename__ = "supplier_bank_accounts"
    supplier_id: Mapped[str] = mapped_column(String(36), ForeignKey("suppliers.id"), nullable=False)
    bank_name: Mapped[str] = mapped_column(String(255), nullable=False)
    swift_bic: Mapped[str] = mapped_column(String(50), nullable=False)
    iban: Mapped[str] = mapped_column(String(100), nullable=False)
    currency: Mapped[str] = mapped_column(String(10), default="USD")
    is_verified: Mapped[bool] = mapped_column(Boolean, default=True)

class SupplierComplianceDoc(TenantAwareModel):
    __tablename__ = "supplier_compliance_docs"
    supplier_id: Mapped[str] = mapped_column(String(36), ForeignKey("suppliers.id"), nullable=False)
    doc_type: Mapped[str] = mapped_column(String(100), nullable=False) # e.g. ISO 9001, Insurance, ESG Report
    file_name: Mapped[str] = mapped_column(String(255), nullable=False)
    expiration_date: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=True)
    status: Mapped[str] = mapped_column(String(50), default="VALID")

class SupplierScorecardHistory(TenantAwareModel):
    __tablename__ = "supplier_scorecard_history"
    supplier_id: Mapped[str] = mapped_column(String(36), ForeignKey("suppliers.id"), nullable=False)
    period: Mapped[str] = mapped_column(String(20), nullable=False) # e.g. 2026-Q2
    quality_score: Mapped[float] = mapped_column(Float, default=95.0)
    delivery_score: Mapped[float] = mapped_column(Float, default=92.0)
    commercial_score: Mapped[float] = mapped_column(Float, default=90.0)
    composite_score: Mapped[float] = mapped_column(Float, default=92.3)

class SupplierActivityLog(TenantAwareModel):
    __tablename__ = "supplier_activity_logs"
    supplier_id: Mapped[str] = mapped_column(String(36), ForeignKey("suppliers.id"), nullable=False)
    activity_type: Mapped[str] = mapped_column(String(100), nullable=False) # e.g. PO_SENT, COMPLIANCE_EXPIRED
    description: Mapped[str] = mapped_column(Text, nullable=False)
    actor: Mapped[str] = mapped_column(String(100), default="System AI")

# ==================== 2. STRATEGIC SOURCING (RFI/RFQ/RFP) ====================

class SourcingEvent(TenantAwareModel):
    __tablename__ = "sourcing_events"
    event_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    event_type: Mapped[SourcingEventTypeEnum] = mapped_column(String(20), nullable=False)
    status: Mapped[SourcingEventStatusEnum] = mapped_column(String(50), default=SourcingEventStatusEnum.DRAFT)
    budget_amount: Mapped[float] = mapped_column(Float, default=0.0)
    deadline_date: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=True)
    technical_weight_pct: Mapped[float] = mapped_column(Float, default=40.0)
    commercial_weight_pct: Mapped[float] = mapped_column(Float, default=60.0)

class SourcingItem(TenantAwareModel):
    __tablename__ = "sourcing_items"
    event_id: Mapped[str] = mapped_column(String(36), ForeignKey("sourcing_events.id"), nullable=False)
    item_description: Mapped[str] = mapped_column(String(255), nullable=False)
    target_quantity: Mapped[float] = mapped_column(Float, nullable=False)
    uom: Mapped[str] = mapped_column(String(50), default="UNITS")
    target_unit_price: Mapped[float] = mapped_column(Float, default=0.0)

class SourcingSupplierInvitation(TenantAwareModel):
    __tablename__ = "sourcing_supplier_invitations"
    event_id: Mapped[str] = mapped_column(String(36), ForeignKey("sourcing_events.id"), nullable=False)
    supplier_id: Mapped[str] = mapped_column(String(36), ForeignKey("suppliers.id"), nullable=False)
    status: Mapped[str] = mapped_column(String(50), default="INVITED") # INVITED, ACCEPTED, DECLINED, SUBMITTED

class BidSubmission(TenantAwareModel):
    __tablename__ = "bid_submissions"
    event_id: Mapped[str] = mapped_column(String(36), ForeignKey("sourcing_events.id"), nullable=False)
    supplier_id: Mapped[str] = mapped_column(String(36), ForeignKey("suppliers.id"), nullable=False)
    submission_code: Mapped[str] = mapped_column(String(50), nullable=False)
    total_bid_amount: Mapped[float] = mapped_column(Float, nullable=False)
    technical_score: Mapped[float] = mapped_column(Float, default=0.0)
    commercial_score: Mapped[float] = mapped_column(Float, default=0.0)
    composite_weighted_score: Mapped[float] = mapped_column(Float, default=0.0)
    ai_recommendation_rank: Mapped[int] = mapped_column(Integer, default=1)
    status: Mapped[str] = mapped_column(String(50), default="SUBMITTED")

class SourcingAward(TenantAwareModel):
    __tablename__ = "sourcing_awards"
    event_id: Mapped[str] = mapped_column(String(36), ForeignKey("sourcing_events.id"), nullable=False)
    winning_bid_id: Mapped[str] = mapped_column(String(36), ForeignKey("bid_submissions.id"), nullable=False)
    awarded_amount: Mapped[float] = mapped_column(Float, nullable=False)
    award_notes: Mapped[str] = mapped_column(Text, nullable=True)

# ==================== 3. PURCHASE REQUESTS & BUDGETS ====================

class BudgetCostCenter(TenantAwareModel):
    __tablename__ = "budget_cost_centers"
    cost_center_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    department_name: Mapped[str] = mapped_column(String(100), nullable=False)
    allocated_budget: Mapped[float] = mapped_column(Float, default=500000.0)
    spent_budget: Mapped[float] = mapped_column(Float, default=120000.0)

class PurchaseRequest(TenantAwareModel):
    __tablename__ = "purchase_requests"
    pr_number: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    requester_email: Mapped[str] = mapped_column(String(255), nullable=False)
    cost_center_id: Mapped[str] = mapped_column(String(36), ForeignKey("budget_cost_centers.id"), nullable=True)
    status: Mapped[PRStatusEnum] = mapped_column(String(50), default=PRStatusEnum.SUBMITTED)
    total_estimated_cost: Mapped[float] = mapped_column(Float, default=0.0)
    priority: Mapped[str] = mapped_column(String(20), default="MEDIUM") # LOW, MEDIUM, HIGH, URGENT
    justification: Mapped[str] = mapped_column(Text, nullable=True)

class PRLineItem(TenantAwareModel):
    __tablename__ = "pr_line_items"
    pr_id: Mapped[str] = mapped_column(String(36), ForeignKey("purchase_requests.id"), nullable=False)
    item_name: Mapped[str] = mapped_column(String(255), nullable=False)
    quantity: Mapped[float] = mapped_column(Float, nullable=False)
    estimated_unit_price: Mapped[float] = mapped_column(Float, nullable=False)

# ==================== 4. CONTRACT MANAGEMENT (CLM) ====================

class ContractAgreement(TenantAwareModel):
    __tablename__ = "contract_agreements"
    contract_number: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    supplier_id: Mapped[str] = mapped_column(String(36), ForeignKey("suppliers.id"), nullable=False)
    contract_type: Mapped[str] = mapped_column(String(50), default="MASTER_SERVICE_AGREEMENT")
    status: Mapped[ContractStatusEnum] = mapped_column(String(50), default=ContractStatusEnum.ACTIVE)
    total_value: Mapped[float] = mapped_column(Float, default=0.0)
    effective_date: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=False)
    expiration_date: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=False)
    auto_renew: Mapped[bool] = mapped_column(Boolean, default=True)
    ai_clause_risk_score: Mapped[float] = mapped_column(Float, default=12.5) # 0 - 100 Risk %

class ContractClause(TenantAwareModel):
    __tablename__ = "contract_clauses"
    contract_id: Mapped[str] = mapped_column(String(36), ForeignKey("contract_agreements.id"), nullable=False)
    clause_title: Mapped[str] = mapped_column(String(100), nullable=False)
    clause_text: Mapped[str] = mapped_column(Text, nullable=False)
    is_standard: Mapped[bool] = mapped_column(Boolean, default=True)
    risk_level: Mapped[str] = mapped_column(String(20), default="LOW")

# ==================== 5. INVOICE & EXCEPTION QUEUE ====================

class InvoiceHeader(TenantAwareModel):
    __tablename__ = "invoice_headers"
    invoice_number: Mapped[str] = mapped_column(String(100), nullable=False)
    supplier_id: Mapped[str] = mapped_column(String(36), ForeignKey("suppliers.id"), nullable=False)
    po_number: Mapped[str] = mapped_column(String(100), nullable=True)
    status: Mapped[InvoiceStatusEnum] = mapped_column(String(50), default=InvoiceStatusEnum.UPLOADED)
    subtotal_amount: Mapped[float] = mapped_column(Float, default=0.0)
    tax_amount: Mapped[float] = mapped_column(Float, default=0.0)
    total_amount: Mapped[float] = mapped_column(Float, default=0.0)
    ocr_confidence_pct: Mapped[float] = mapped_column(Float, default=98.5)
    is_duplicate: Mapped[bool] = mapped_column(Boolean, default=False)

class InvoiceExceptionQueue(TenantAwareModel):
    __tablename__ = "invoice_exception_queue"
    invoice_id: Mapped[str] = mapped_column(String(36), ForeignKey("invoice_headers.id"), nullable=False)
    exception_type: Mapped[ExceptionTypeEnum] = mapped_column(String(50), nullable=False)
    variance_amount: Mapped[float] = mapped_column(Float, default=0.0)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    is_resolved: Mapped[bool] = mapped_column(Boolean, default=False)
    resolution_notes: Mapped[str] = mapped_column(Text, nullable=True)

# ==================== 6. WORKFLOW APPROVAL ENGINE ====================

class ApprovalPolicy(TenantAwareModel):
    __tablename__ = "approval_policies"
    policy_name: Mapped[str] = mapped_column(String(100), nullable=False)
    domain_type: Mapped[str] = mapped_column(String(50), nullable=False) # e.g. PO, PR, INVOICE
    min_amount: Mapped[float] = mapped_column(Float, default=0.0)
    max_amount: Mapped[float] = mapped_column(Float, default=100000.0)
    approver_role: Mapped[str] = mapped_column(String(50), nullable=False)
    sequence_order: Mapped[int] = mapped_column(Integer, default=1)

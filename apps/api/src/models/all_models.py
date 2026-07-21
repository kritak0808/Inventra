from sqlalchemy import String, Float, Integer, Boolean, ForeignKey, Text, DateTime, Enum, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
import enum
import datetime
import uuid
from src.core.database import TenantAwareModel

# ==================== ENUMS ====================

class UserRoleEnum(str, enum.Enum):
    CSCO = "CSCO"
    PROCUREMENT_DIRECTOR = "PROCUREMENT_DIRECTOR"
    INVENTORY_ANALYST = "INVENTORY_ANALYST"
    WAREHOUSE_MANAGER = "WAREHOUSE_MANAGER"
    LOGISTICS_COORDINATOR = "LOGISTICS_COORDINATOR"
    SYSTEM_ADMIN = "SYSTEM_ADMIN"

class MovementTypeEnum(str, enum.Enum):
    INBOUND_RECEIPT = "INBOUND_RECEIPT"
    OUTBOUND_SHIPMENT = "OUTBOUND_SHIPMENT"
    INTERNAL_TRANSFER = "INTERNAL_TRANSFER"
    SCRAP_ADJUSTMENT = "SCRAP_ADJUSTMENT"
    RESERVATION = "RESERVATION"

class POStatusEnum(str, enum.Enum):
    DRAFT = "DRAFT"
    SUBMITTED = "SUBMITTED"
    APPROVED = "APPROVED"
    SENT_TO_VENDOR = "SENT_TO_VENDOR"
    PARTIALLY_RECEIVED = "PARTIALLY_RECEIVED"
    COMPLETED = "COMPLETED"
    CANCELLED = "CANCELLED"

class ShipmentStatusEnum(str, enum.Enum):
    PENDING_DISPATCH = "PENDING_DISPATCH"
    IN_TRANSIT = "IN_TRANSIT"
    CUSTOMS_HOLD = "CUSTOMS_HOLD"
    DELIVERED = "DELIVERED"
    DELAYED = "DELAYED"
    EXCEPTION = "EXCEPTION"

class VehicleStatusEnum(str, enum.Enum):
    AVAILABLE = "AVAILABLE"
    IN_TRANSIT = "IN_TRANSIT"
    MAINTENANCE = "MAINTENANCE"
    DECOMMISSIONED = "DECOMMISSIONED"

class RiskLevelEnum(str, enum.Enum):
    LOW = "LOW"
    MEDIUM = "MEDIUM"
    HIGH = "HIGH"
    CRITICAL = "CRITICAL"

# ==================== IAM & MULTI-TENANCY ====================

class Organization(TenantAwareModel):
    __tablename__ = "organizations"
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    industry: Mapped[str] = mapped_column(String(100), nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

class User(TenantAwareModel):
    __tablename__ = "users"
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    full_name: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[UserRoleEnum] = mapped_column(String(50), default=UserRoleEnum.INVENTORY_ANALYST)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    is_mfa_enabled: Mapped[bool] = mapped_column(Boolean, default=False)
    permissions_json: Mapped[dict] = mapped_column(JSON, default=list)

class APIKey(TenantAwareModel):
    __tablename__ = "api_keys"
    key_name: Mapped[str] = mapped_column(String(100), nullable=False)
    api_key_hash: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    role: Mapped[str] = mapped_column(String(50), default="READ_ONLY")
    expires_at: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=True)

# ==================== MASTER DATA CATALOG ====================

class Category(TenantAwareModel):
    __tablename__ = "categories"
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=True)

class Product(TenantAwareModel):
    __tablename__ = "products"
    sku: Mapped[str] = mapped_column(String(100), index=True, nullable=False)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    category_id: Mapped[str] = mapped_column(String(36), ForeignKey("categories.id"), nullable=True)
    uom: Mapped[str] = mapped_column(String(50), default="UNITS")  # e.g., PALLET, BOX, UNIT
    unit_cost: Mapped[float] = mapped_column(Float, default=0.0)
    unit_price: Mapped[float] = mapped_column(Float, default=0.0)
    reorder_point: Mapped[int] = mapped_column(Integer, default=50)
    safety_stock: Mapped[int] = mapped_column(Integer, default=20)
    lead_time_days: Mapped[int] = mapped_column(Integer, default=7)
    weight_kg: Mapped[float] = mapped_column(Float, default=1.0)
    is_serial_tracked: Mapped[bool] = mapped_column(Boolean, default=False)

# ==================== WAREHOUSE & TOPOLOGY ====================

class Warehouse(TenantAwareModel):
    __tablename__ = "warehouses"
    code: Mapped[str] = mapped_column(String(50), index=True, nullable=False)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    location_city: Mapped[str] = mapped_column(String(100), nullable=False)
    location_country: Mapped[str] = mapped_column(String(100), nullable=False)
    latitude: Mapped[float] = mapped_column(Float, default=0.0)
    longitude: Mapped[float] = mapped_column(Float, default=0.0)
    capacity_sqft: Mapped[float] = mapped_column(Float, default=100000.0)
    utilization_pct: Mapped[float] = mapped_column(Float, default=65.0)

class StorageBin(TenantAwareModel):
    __tablename__ = "storage_bins"
    warehouse_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouses.id"), nullable=False)
    zone: Mapped[str] = mapped_column(String(50), nullable=False)  # e.g., Zone A
    aisle: Mapped[str] = mapped_column(String(20), nullable=False) # e.g., Aisle 04
    rack: Mapped[str] = mapped_column(String(20), nullable=False)  # e.g., Rack 12
    shelf: Mapped[str] = mapped_column(String(20), nullable=False) # e.g., Shelf C
    bin_code: Mapped[str] = mapped_column(String(50), nullable=False) # e.g., A04-R12-C-01

# ==================== INVENTORY INTELLIGENCE ====================

class StockUnit(TenantAwareModel):
    __tablename__ = "stock_units"
    product_id: Mapped[str] = mapped_column(String(36), ForeignKey("products.id"), nullable=False)
    warehouse_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouses.id"), nullable=False)
    bin_code: Mapped[str] = mapped_column(String(50), default="MAIN-BIN")
    quantity_on_hand: Mapped[float] = mapped_column(Float, default=0.0)
    quantity_reserved: Mapped[float] = mapped_column(Float, default=0.0)
    quantity_in_transit: Mapped[float] = mapped_column(Float, default=0.0)

class StockMovementLedger(TenantAwareModel):
    __tablename__ = "stock_movement_ledger"
    product_id: Mapped[str] = mapped_column(String(36), ForeignKey("products.id"), nullable=False)
    warehouse_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouses.id"), nullable=False)
    movement_type: Mapped[MovementTypeEnum] = mapped_column(String(50), nullable=False)
    delta_quantity: Mapped[float] = mapped_column(Float, nullable=False)
    resulting_balance: Mapped[float] = mapped_column(Float, nullable=False)
    reference_code: Mapped[str] = mapped_column(String(100), nullable=True) # PO Number or Shipment Code
    notes: Mapped[str] = mapped_column(Text, nullable=True)

# ==================== PROCUREMENT & VRM ====================

class Supplier(TenantAwareModel):
    __tablename__ = "suppliers"
    code: Mapped[str] = mapped_column(String(50), index=True, nullable=False)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    contact_email: Mapped[str] = mapped_column(String(255), nullable=False)
    country: Mapped[str] = mapped_column(String(100), nullable=False)
    quality_score: Mapped[float] = mapped_column(Float, default=95.0) # 0 - 100
    otif_rate_pct: Mapped[float] = mapped_column(Float, default=92.5) # On-Time In-Full %
    risk_level: Mapped[RiskLevelEnum] = mapped_column(String(20), default=RiskLevelEnum.LOW)
    lead_time_variance_days: Mapped[float] = mapped_column(Float, default=1.2)

class PurchaseOrder(TenantAwareModel):
    __tablename__ = "purchase_orders"
    po_number: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    supplier_id: Mapped[str] = mapped_column(String(36), ForeignKey("suppliers.id"), nullable=False)
    warehouse_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouses.id"), nullable=False)
    status: Mapped[POStatusEnum] = mapped_column(String(50), default=POStatusEnum.DRAFT)
    total_amount: Mapped[float] = mapped_column(Float, default=0.0)
    expected_delivery_date: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=True)
    ai_risk_assessment: Mapped[str] = mapped_column(Text, nullable=True)

class POLineItem(TenantAwareModel):
    __tablename__ = "po_line_items"
    po_id: Mapped[str] = mapped_column(String(36), ForeignKey("purchase_orders.id"), nullable=False)
    product_id: Mapped[str] = mapped_column(String(36), ForeignKey("products.id"), nullable=False)
    quantity_ordered: Mapped[float] = mapped_column(Float, nullable=False)
    quantity_received: Mapped[float] = mapped_column(Float, default=0.0)
    unit_price: Mapped[float] = mapped_column(Float, nullable=False)

# ==================== LOGISTICS & FLEET ====================

class FleetVehicle(TenantAwareModel):
    __tablename__ = "fleet_vehicles"
    vin: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    license_plate: Mapped[str] = mapped_column(String(50), nullable=False)
    model: Mapped[str] = mapped_column(String(100), nullable=False)
    capacity_tons: Mapped[float] = mapped_column(Float, default=15.0)
    status: Mapped[VehicleStatusEnum] = mapped_column(String(50), default=VehicleStatusEnum.AVAILABLE)
    current_latitude: Mapped[float] = mapped_column(Float, default=0.0)
    current_longitude: Mapped[float] = mapped_column(Float, default=0.0)
    fuel_level_pct: Mapped[float] = mapped_column(Float, default=85.0)

class Shipment(TenantAwareModel):
    __tablename__ = "shipments"
    shipment_code: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    origin_warehouse_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouses.id"), nullable=False)
    destination_name: Mapped[str] = mapped_column(String(255), nullable=False)
    destination_lat: Mapped[float] = mapped_column(Float, default=0.0)
    destination_lng: Mapped[float] = mapped_column(Float, default=0.0)
    assigned_vehicle_id: Mapped[str] = mapped_column(String(36), ForeignKey("fleet_vehicles.id"), nullable=True)
    status: Mapped[ShipmentStatusEnum] = mapped_column(String(50), default=ShipmentStatusEnum.PENDING_DISPATCH)
    eta_timestamp: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=True)
    delay_prediction_minutes: Mapped[int] = mapped_column(Integer, default=0)

# ==================== WORKFLOW ENGINE & AUDIT ====================

class WorkflowRule(TenantAwareModel):
    __tablename__ = "workflow_rules"
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    trigger_event: Mapped[str] = mapped_column(String(100), nullable=False) # e.g. STOCK_BELOW_SAFETY
    condition_json: Mapped[dict] = mapped_column(JSON, default=dict)
    actions_json: Mapped[dict] = mapped_column(JSON, default=list)
    is_enabled: Mapped[bool] = mapped_column(Boolean, default=True)

class AuditLogEntry(TenantAwareModel):
    __tablename__ = "audit_log_entries"
    actor_email: Mapped[str] = mapped_column(String(255), nullable=False)
    action: Mapped[str] = mapped_column(String(100), nullable=False)
    resource_type: Mapped[str] = mapped_column(String(100), nullable=False)
    resource_id: Mapped[str] = mapped_column(String(100), nullable=True)
    payload_json: Mapped[dict] = mapped_column(JSON, default=dict)
    hash_chain: Mapped[str] = mapped_column(String(255), nullable=False) # SHA-256 tamper-evident hash

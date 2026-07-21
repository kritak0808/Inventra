from sqlalchemy import String, Float, Integer, Boolean, ForeignKey, Text, DateTime, Enum, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
import enum
import datetime
from src.core.database import TenantAwareModel

# ==================== PHASE 3 WMS ENUMS ====================

class ZoneTypeEnum(str, enum.Enum):
    BULK_STORAGE = "BULK_STORAGE"
    HIGH_BAY_RACK = "HIGH_BAY_RACK"
    COLD_STORAGE = "COLD_STORAGE"
    HAZARDOUS_MAT = "HAZARDOUS_MAT"
    PICKING_FAST_MOVE = "PICKING_FAST_MOVE"
    STAGING_RECEIVING = "STAGING_RECEIVING"
    STAGING_SHIPPING = "STAGING_SHIPPING"

class EquipmentTypeEnum(str, enum.Enum):
    FORKLIFT_ELECTRIC = "FORKLIFT_ELECTRIC"
    PALLET_JACK = "PALLET_JACK"
    AGV_ROBOT = "AGV_ROBOT"
    CONVEYOR_BELT = "CONVEYOR_BELT"
    HANDHELD_SCANNER = "HANDHELD_SCANNER"

class WaveStatusEnum(str, enum.Enum):
    CREATED = "CREATED"
    RELEASED = "RELEASED"
    IN_PROGRESS = "IN_PROGRESS"
    COMPLETED = "COMPLETED"
    CANCELLED = "CANCELLED"

class DockStatusEnum(str, enum.Enum):
    AVAILABLE = "AVAILABLE"
    OCCUPIED_LOADING = "OCCUPIED_LOADING"
    OCCUPIED_UNLOADING = "OCCUPIED_UNLOADING"
    MAINTENANCE = "MAINTENANCE"

# ==================== 1. WAREHOUSE HIERARCHICAL TOPOLOGY ====================

class WarehouseZone(TenantAwareModel):
    __tablename__ = "warehouse_zones"
    warehouse_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouses.id"), nullable=False)
    zone_code: Mapped[str] = mapped_column(String(50), nullable=False) # e.g. ZONE-A
    zone_name: Mapped[str] = mapped_column(String(100), nullable=False)
    zone_type: Mapped[ZoneTypeEnum] = mapped_column(String(50), default=ZoneTypeEnum.HIGH_BAY_RACK)
    target_temperature_c: Mapped[float] = mapped_column(Float, default=20.0) # Cold storage if < 4.0
    capacity_sqft: Mapped[float] = mapped_column(Float, default=25000.0)
    occupied_pct: Mapped[float] = mapped_column(Float, default=68.5)

class WarehouseAisle(TenantAwareModel):
    __tablename__ = "warehouse_aisles"
    zone_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouse_zones.id"), nullable=False)
    aisle_code: Mapped[str] = mapped_column(String(20), nullable=False) # e.g. AISLE-04
    x_start_coord: Mapped[float] = mapped_column(Float, default=0.0)
    y_start_coord: Mapped[float] = mapped_column(Float, default=0.0)
    x_end_coord: Mapped[float] = mapped_column(Float, default=50.0)
    y_end_coord: Mapped[float] = mapped_column(Float, default=0.0)

class WarehouseRack(TenantAwareModel):
    __tablename__ = "warehouse_racks"
    aisle_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouse_aisles.id"), nullable=False)
    rack_code: Mapped[str] = mapped_column(String(20), nullable=False) # e.g. RACK-12
    max_weight_capacity_kg: Mapped[float] = mapped_column(Float, default=5000.0)
    total_shelves: Mapped[int] = mapped_column(Integer, default=5)

class WarehouseShelf(TenantAwareModel):
    __tablename__ = "warehouse_shelves"
    rack_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouse_racks.id"), nullable=False)
    shelf_level: Mapped[int] = mapped_column(Integer, nullable=False) # 1 to N
    shelf_code: Mapped[str] = mapped_column(String(20), nullable=False) # e.g. SHELF-C

class WarehouseBinLocation(TenantAwareModel):
    __tablename__ = "warehouse_bin_locations"
    shelf_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouse_shelves.id"), nullable=False)
    bin_code: Mapped[str] = mapped_column(String(50), index=True, nullable=False) # e.g. A04-R12-C-01
    barcode: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    rfid_tag_id: Mapped[str] = mapped_column(String(100), nullable=True)
    max_weight_kg: Mapped[float] = mapped_column(Float, default=1000.0)
    current_weight_kg: Mapped[float] = mapped_column(Float, default=450.0)
    is_occupied: Mapped[bool] = mapped_column(Boolean, default=True)
    is_reserved: Mapped[bool] = mapped_column(Boolean, default=False)
    velocity_category: Mapped[str] = mapped_column(String(10), default="A") # ABC Analysis Class A, B, or C

# ==================== 2. INVENTORY BATCH, LOT & SERIAL TRACKING ====================

class InventoryBatch(TenantAwareModel):
    __tablename__ = "inventory_batches"
    product_id: Mapped[str] = mapped_column(String(36), ForeignKey("products.id"), nullable=False)
    batch_number: Mapped[str] = mapped_column(String(100), index=True, nullable=False)
    manufacture_date: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=True)
    expiration_date: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=True)
    lot_code: Mapped[str] = mapped_column(String(100), nullable=True)
    is_quarantined: Mapped[bool] = mapped_column(Boolean, default=False)

class InventorySerialTrack(TenantAwareModel):
    __tablename__ = "inventory_serial_tracks"
    product_id: Mapped[str] = mapped_column(String(36), ForeignKey("products.id"), nullable=False)
    serial_number: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    current_bin_code: Mapped[str] = mapped_column(String(50), nullable=False)
    status: Mapped[str] = mapped_column(String(50), default="IN_STOCK") # IN_STOCK, PICKED, SHIPPED, RETURNED

class CycleCountOrder(TenantAwareModel):
    __tablename__ = "cycle_count_orders"
    count_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    warehouse_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouses.id"), nullable=False)
    target_zone: Mapped[str] = mapped_column(String(50), default="ALL")
    status: Mapped[str] = mapped_column(String(50), default="IN_PROGRESS")
    discrepancy_count: Mapped[int] = mapped_column(Integer, default=0)

# ==================== 3. BARCODE & RFID PLATFORM ====================

class BarcodeLabel(TenantAwareModel):
    __tablename__ = "barcode_labels"
    label_code: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    gs1_format: Mapped[str] = mapped_column(String(255), nullable=False)
    entity_type: Mapped[str] = mapped_column(String(50), nullable=False) # PALLET, BIN, ITEM, SHIPMENT
    entity_id: Mapped[str] = mapped_column(String(36), nullable=False)

class RFIDTag(TenantAwareModel):
    __tablename__ = "rfid_tags"
    epc_hex: Mapped[str] = mapped_column(String(100), unique=True, nullable=False) # Electronic Product Code
    associated_entity_type: Mapped[str] = mapped_column(String(50), nullable=False)
    associated_entity_id: Mapped[str] = mapped_column(String(36), nullable=False)
    last_read_antenna_id: Mapped[str] = mapped_column(String(50), default="ANT-RECEIVING-01")
    last_read_timestamp: Mapped[datetime.datetime] = mapped_column(DateTime, default=datetime.datetime.utcnow)

class ScanHistoryLog(TenantAwareModel):
    __tablename__ = "scan_history_logs"
    scan_type: Mapped[str] = mapped_column(String(50), nullable=False) # BARCODE_RECEIVING, RFID_GATE_PASS
    scanned_value: Mapped[str] = mapped_column(String(255), nullable=False)
    scanner_device_id: Mapped[str] = mapped_column(String(50), default="SCAN-HANDHELD-04")
    operator_email: Mapped[str] = mapped_column(String(255), nullable=False)
    is_valid: Mapped[bool] = mapped_column(Boolean, default=True)

# ==================== 4. PICKING & PACKING INTELLIGENCE ====================

class PickingWave(TenantAwareModel):
    __tablename__ = "picking_waves"
    wave_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    warehouse_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouses.id"), nullable=False)
    picking_type: Mapped[str] = mapped_column(String(50), default="WAVE_ZONE_PICKING")
    status: Mapped[WaveStatusEnum] = mapped_column(String(50), default=WaveStatusEnum.RELEASED)
    total_pick_units: Mapped[int] = mapped_column(Integer, default=150)
    completed_pick_units: Mapped[int] = mapped_column(Integer, default=45)
    ai_route_distance_meters: Mapped[float] = mapped_column(Float, default=420.0)

class PickingTask(TenantAwareModel):
    __tablename__ = "picking_tasks"
    wave_id: Mapped[str] = mapped_column(String(36), ForeignKey("picking_waves.id"), nullable=False)
    source_bin_code: Mapped[str] = mapped_column(String(50), nullable=False)
    product_id: Mapped[str] = mapped_column(String(36), ForeignKey("products.id"), nullable=False)
    quantity_to_pick: Mapped[float] = mapped_column(Float, nullable=False)
    sequence_order: Mapped[int] = mapped_column(Integer, nullable=False)
    assigned_picker_email: Mapped[str] = mapped_column(String(255), nullable=True)
    is_completed: Mapped[bool] = mapped_column(Boolean, default=False)

class PackingStation(TenantAwareModel):
    __tablename__ = "packing_stations"
    station_code: Mapped[str] = mapped_column(String(50), nullable=False)
    warehouse_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouses.id"), nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    current_packer_email: Mapped[str] = mapped_column(String(255), nullable=True)

# ==================== 5. DOCK & YARD MANAGEMENT ====================

class DockDoor(TenantAwareModel):
    __tablename__ = "dock_doors"
    warehouse_id: Mapped[str] = mapped_column(String(36), ForeignKey("warehouses.id"), nullable=False)
    door_code: Mapped[str] = mapped_column(String(50), nullable=False) # e.g. DOCK-01
    door_type: Mapped[str] = mapped_column(String(50), default="RECEIVING") # RECEIVING, SHIPPING
    status: Mapped[DockStatusEnum] = mapped_column(String(50), default=DockStatusEnum.AVAILABLE)

class DockAppointment(TenantAwareModel):
    __tablename__ = "dock_appointments"
    dock_door_id: Mapped[str] = mapped_column(String(36), ForeignKey("dock_doors.id"), nullable=False)
    carrier_name: Mapped[str] = mapped_column(String(255), nullable=False)
    trailer_license_plate: Mapped[str] = mapped_column(String(50), nullable=False)
    scheduled_time: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=False)
    actual_arrival_time: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=True)
    status: Mapped[str] = mapped_column(String(50), default="SCHEDULED") # SCHEDULED, UNLOADING, COMPLETED

# ==================== 6. LABOR & EQUIPMENT MANAGEMENT ====================

class WarehouseEmployee(TenantAwareModel):
    __tablename__ = "warehouse_employees"
    employee_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    full_name: Mapped[str] = mapped_column(String(255), nullable=False)
    email: Mapped[str] = mapped_column(String(255), nullable=False)
    assigned_zone: Mapped[str] = mapped_column(String(50), default="ZONE-A")
    skill_level: Mapped[str] = mapped_column(String(50), default="CERTIFIED_FORKLIFT")
    productivity_pick_rate_ph: Mapped[float] = mapped_column(Float, default=125.0) # Picks per hour

class WarehouseEquipment(TenantAwareModel):
    __tablename__ = "warehouse_equipment"
    equipment_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False) # e.g. AGV-ROBOT-04
    equipment_type: Mapped[EquipmentTypeEnum] = mapped_column(String(50), default=EquipmentTypeEnum.AGV_ROBOT)
    battery_level_pct: Mapped[float] = mapped_column(Float, default=94.0)
    current_x: Mapped[float] = mapped_column(Float, default=12.5)
    current_y: Mapped[float] = mapped_column(Float, default=34.0)
    health_score: Mapped[float] = mapped_column(Float, default=98.0)
    status: Mapped[str] = mapped_column(String(50), default="OPERATIONAL")

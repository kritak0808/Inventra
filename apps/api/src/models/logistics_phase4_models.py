from sqlalchemy import String, Float, Integer, Boolean, ForeignKey, Text, DateTime, Enum, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
import enum
import datetime
from src.core.database import TenantAwareModel

# ==================== PHASE 4 LOGISTICS ENUMS ====================

class TransportModeEnum(str, enum.Enum):
    ROAD_FREIGHT = "ROAD_FREIGHT"
    RAIL_FREIGHT = "RAIL_FREIGHT"
    OCEAN_FREIGHT = "OCEAN_FREIGHT"
    AIR_FREIGHT = "AIR_FREIGHT"
    INTERMODAL = "INTERMODAL"

class ControlTowerAlertLevelEnum(str, enum.Enum):
    INFO = "INFO"
    WARNING = "WARNING"
    CRITICAL_DELAY = "CRITICAL_DELAY"
    CUSTOMS_HOLD = "CUSTOMS_HOLD"
    TEMPERATURE_SPIKE = "TEMPERATURE_SPIKE"

# ==================== 1. TRANSPORTATION MANAGEMENT (TMS) ====================

class FreightOrder(TenantAwareModel):
    __tablename__ = "freight_orders"
    order_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False) # e.g. FO-2026-904
    transport_mode: Mapped[TransportModeEnum] = mapped_column(String(50), default=TransportModeEnum.ROAD_FREIGHT)
    total_weight_kg: Mapped[float] = mapped_column(Float, default=12500.0)
    total_volume_cbm: Mapped[float] = mapped_column(Float, default=45.0)
    freight_cost_usd: Mapped[float] = mapped_column(Float, default=4200.0)
    co2_emissions_kg: Mapped[float] = mapped_column(Float, default=320.0)
    status: Mapped[str] = mapped_column(String(50), default="PLANNED") # PLANNED, IN_TRANSIT, DELIVERED

class ShipmentLeg(TenantAwareModel):
    __tablename__ = "shipment_legs"
    freight_order_id: Mapped[str] = mapped_column(String(36), ForeignKey("freight_orders.id"), nullable=False)
    leg_sequence: Mapped[int] = mapped_column(Integer, default=1)
    origin_name: Mapped[str] = mapped_column(String(255), nullable=False)
    destination_name: Mapped[str] = mapped_column(String(255), nullable=False)
    carrier_name: Mapped[str] = mapped_column(String(255), nullable=False)
    estimated_departure: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=False)
    estimated_arrival: Mapped[datetime.datetime] = mapped_column(DateTime, nullable=False)

class ContainerTracking(TenantAwareModel):
    __tablename__ = "container_trackings"
    container_number: Mapped[str] = mapped_column(String(50), unique=True, nullable=False) # e.g. MSCU-904128
    vessel_name: Mapped[str] = mapped_column(String(100), default="MSC OSCAR")
    current_port: Mapped[str] = mapped_column(String(100), default="Port of Rotterdam")
    customs_clearance_status: Mapped[str] = mapped_column(String(50), default="CLEARED")

# ==================== 2. FLEET MANAGEMENT & TELEMATICS ====================

class VehicleRegistry(TenantAwareModel):
    __tablename__ = "vehicle_registries"
    vehicle_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    vin: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    license_plate: Mapped[str] = mapped_column(String(50), nullable=False)
    make_model: Mapped[str] = mapped_column(String(100), default="Volvo FH Electric 500")
    odometer_km: Mapped[float] = mapped_column(Float, default=142500.0)
    fuel_capacity_liters: Mapped[float] = mapped_column(Float, default=400.0)
    fuel_level_pct: Mapped[float] = mapped_column(Float, default=88.5)
    health_score_pct: Mapped[float] = mapped_column(Float, default=96.0)

class DriverProfile(TenantAwareModel):
    __tablename__ = "driver_profiles"
    driver_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    full_name: Mapped[str] = mapped_column(String(255), nullable=False)
    license_number: Mapped[str] = mapped_column(String(100), nullable=False)
    hos_available_hours: Mapped[float] = mapped_column(Float, default=8.5) # Hours of Service remaining
    safety_rating_score: Mapped[float] = mapped_column(Float, default=98.0)
    status: Mapped[str] = mapped_column(String(50), default="AVAILABLE") # AVAILABLE, DRIVING, ON_REST

class FuelLog(TenantAwareModel):
    __tablename__ = "fuel_logs"
    vehicle_id: Mapped[str] = mapped_column(String(36), ForeignKey("vehicle_registries.id"), nullable=False)
    liters_filled: Mapped[float] = mapped_column(Float, nullable=False)
    cost_usd: Mapped[float] = mapped_column(Float, nullable=False)
    station_location: Mapped[str] = mapped_column(String(255), nullable=False)

# ==================== 3. SHIPMENT VISIBILITY & PROOF OF DELIVERY ====================

class ProofOfDelivery(TenantAwareModel):
    __tablename__ = "proof_of_deliveries"
    shipment_code: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    recipient_name: Mapped[str] = mapped_column(String(255), nullable=False)
    digital_signature_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    photo_evidence_url: Mapped[str] = mapped_column(String(255), nullable=True)
    delivered_timestamp: Mapped[datetime.datetime] = mapped_column(DateTime, default=datetime.datetime.utcnow)

class GeofenceAlert(TenantAwareModel):
    __tablename__ = "geofence_alerts"
    shipment_code: Mapped[str] = mapped_column(String(100), nullable=False)
    geofence_name: Mapped[str] = mapped_column(String(100), nullable=False) # e.g. Hamburg Hub Geofence
    event_type: Mapped[str] = mapped_column(String(20), nullable=False) # ENTERED, EXITED
    timestamp: Mapped[datetime.datetime] = mapped_column(DateTime, default=datetime.datetime.utcnow)

# ==================== 4. CONTROL TOWER & IOT TELEMETRY ====================

class IoTTelemetryStream(TenantAwareModel):
    __tablename__ = "iot_telemetry_streams"
    device_id: Mapped[str] = mapped_column(String(50), index=True, nullable=False)
    latitude: Mapped[float] = mapped_column(Float, nullable=False)
    longitude: Mapped[float] = mapped_column(Float, nullable=False)
    temperature_c: Mapped[float] = mapped_column(Float, default=2.5) # Cold-chain temp
    humidity_pct: Mapped[float] = mapped_column(Float, default=45.0)
    door_is_open: Mapped[bool] = mapped_column(Boolean, default=False)
    shock_g_force: Mapped[float] = mapped_column(Float, default=0.2)
    speed_kmh: Mapped[float] = mapped_column(Float, default=78.5)

class ControlTowerAlert(TenantAwareModel):
    __tablename__ = "control_tower_alerts"
    shipment_code: Mapped[str] = mapped_column(String(100), nullable=False)
    alert_level: Mapped[ControlTowerAlertLevelEnum] = mapped_column(String(50), default=ControlTowerAlertLevelEnum.WARNING)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    recommended_ai_mitigation: Mapped[str] = mapped_column(Text, nullable=True)
    is_resolved: Mapped[bool] = mapped_column(Boolean, default=False)

# ==================== 5. CARRIER & REVERSE LOGISTICS ====================

class CarrierContract(TenantAwareModel):
    __tablename__ = "carrier_contracts"
    carrier_name: Mapped[str] = mapped_column(String(255), nullable=False)
    contract_number: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    agreed_rate_per_km: Mapped[float] = mapped_column(Float, default=1.85)
    otif_target_pct: Mapped[float] = mapped_column(Float, default=98.0)
    actual_otif_pct: Mapped[float] = mapped_column(Float, default=98.4)

class ReverseLogisticsReturnOrder(TenantAwareModel):
    __tablename__ = "reverse_logistics_return_orders"
    return_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    customer_name: Mapped[str] = mapped_column(String(255), nullable=False)
    product_sku: Mapped[str] = mapped_column(String(100), nullable=False)
    return_reason: Mapped[str] = mapped_column(String(255), nullable=False)
    disposition: Mapped[str] = mapped_column(String(50), default="REFURBISH") # REFURBISH, RECYCLE, SCRAP

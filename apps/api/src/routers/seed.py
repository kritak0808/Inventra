from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete

from src.core.database import get_db, Base, engine
from src.core.security import get_password_hash
from src.models.all_models import (
    User, UserRoleEnum, Organization, Category, Product, Warehouse, StorageBin,
    StockUnit, StockMovementLedger, MovementTypeEnum, Supplier, PurchaseOrder,
    POLineItem, POStatusEnum, FleetVehicle, Shipment, ShipmentStatusEnum, RiskLevelEnum
)

router = APIRouter(prefix="/seed", tags=["System Administration & Seed Generator"])

@router.post("/init")
async def seed_database(db: AsyncSession = Depends(get_db)):
    """
    Initializes tables and seeds production-grade enterprise demo data.
    """
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    # Check if admin already exists
    res = await db.execute(select(User).where(User.email == "admin@inventra.ai"))
    if res.scalars().first():
        return {"success": True, "message": "Database already populated"}

    tenant_id = "tenant_global_enterprise"
    
    # 1. Organization
    org = Organization(
        tenant_id=tenant_id,
        name="Inventra Global Logistics Corp",
        code="INV-GLOBAL",
        industry="Automotive & High-Tech Manufacturing"
    )
    db.add(org)
    
    # 2. Users across Personas
    admin_user = User(
        tenant_id=tenant_id,
        email="admin@inventra.ai",
        hashed_password=get_password_hash("AdminPass123!"),
        full_name="Alexander Wright (CSCO)",
        role=UserRoleEnum.CSCO,
        permissions_json=["admin:all", "read:all", "write:all"]
    )
    buyer_user = User(
        tenant_id=tenant_id,
        email="procurement@inventra.ai",
        hashed_password=get_password_hash("ProcurePass123!"),
        full_name="Sarah Jenkins (Procurement Dir)",
        role=UserRoleEnum.PROCUREMENT_DIRECTOR,
        permissions_json=["read:all", "write:procurement"]
    )
    db.add_all([admin_user, buyer_user])
    
    # 3. Categories & Products
    cat_elec = Category(tenant_id=tenant_id, name="Microelectronics & ICs", description="High-frequency semiconductors and microcontrollers")
    cat_auto = Category(tenant_id=tenant_id, name="Automotive Powertrain", description="EV Battery cells and motor assemblies")
    db.add_all([cat_elec, cat_auto])
    await db.flush()

    prod_1 = Product(
        tenant_id=tenant_id,
        sku="SKU-ELEC-904",
        name="Quantum-7 Microcontroller Unit (MCU)",
        category_id=cat_elec.id,
        uom="UNITS",
        unit_cost=125.00,
        unit_price=189.00,
        reorder_point=100,
        safety_stock=40,
        lead_time_days=10
    )
    prod_2 = Product(
        tenant_id=tenant_id,
        sku="SKU-AUTO-402",
        name="Lithium Solid-State Cell Module (80kWh)",
        category_id=cat_auto.id,
        uom="MODULES",
        unit_cost=3400.00,
        unit_price=4800.00,
        reorder_point=25,
        safety_stock=10,
        lead_time_days=14
    )
    prod_3 = Product(
        tenant_id=tenant_id,
        sku="SKU-RAW-110",
        name="High-Purity Cobalt Oxide Substrate",
        category_id=cat_auto.id,
        uom="KG",
        unit_cost=85.00,
        unit_price=120.00,
        reorder_point=500,
        safety_stock=150,
        lead_time_days=7
    )
    db.add_all([prod_1, prod_2, prod_3])
    await db.flush()

    # 4. Warehouses
    wh_hamburg = Warehouse(tenant_id=tenant_id, code="WH-HAM-01", name="Facility North (Hamburg)", location_city="Hamburg", location_country="Germany", latitude=53.5511, longitude=9.9937, capacity_sqft=150000)
    wh_frankfurt = Warehouse(tenant_id=tenant_id, code="WH-FRA-02", name="Facility Central (Frankfurt)", location_city="Frankfurt", location_country="Germany", latitude=50.1109, longitude=8.6821, capacity_sqft=220000)
    wh_rotterdam = Warehouse(tenant_id=tenant_id, code="WH-RTM-03", name="Facility West (Rotterdam Port)", location_city="Rotterdam", location_country="Netherlands", latitude=51.9244, longitude=4.4777, capacity_sqft=310000)
    db.add_all([wh_hamburg, wh_frankfurt, wh_rotterdam])
    await db.flush()

    # 5. Stock Units & Ledger
    su_1 = StockUnit(tenant_id=tenant_id, product_id=prod_1.id, warehouse_id=wh_frankfurt.id, bin_code="A04-R12-C-01", quantity_on_hand=350.0, quantity_reserved=20.0)
    su_2 = StockUnit(tenant_id=tenant_id, product_id=prod_2.id, warehouse_id=wh_hamburg.id, bin_code="B01-R02-A-04", quantity_on_hand=18.0, quantity_reserved=5.0) # Below safety!
    su_3 = StockUnit(tenant_id=tenant_id, product_id=prod_3.id, warehouse_id=wh_rotterdam.id, bin_code="C10-R08-D-02", quantity_on_hand=1200.0, quantity_reserved=100.0)
    db.add_all([su_1, su_2, su_3])

    ledger_1 = StockMovementLedger(
        tenant_id=tenant_id, product_id=prod_1.id, warehouse_id=wh_frankfurt.id,
        movement_type=MovementTypeEnum.INBOUND_RECEIPT, delta_quantity=350.0, resulting_balance=350.0,
        reference_code="PO-2026-INIT01", notes="Initial stock receipt from Apex Global Logistics"
    )
    db.add(ledger_1)

    # 6. Suppliers
    supp_apex = Supplier(tenant_id=tenant_id, code="SUPP-APEX", name="Apex Semiconductor GmbH", contact_email="orders@apex-semi.de", country="Germany", quality_score=98.5, otif_rate_pct=99.1, risk_level=RiskLevelEnum.LOW)
    supp_quantum = Supplier(tenant_id=tenant_id, code="SUPP-QTM", name="Quantum Microtech International", contact_email="sales@quantum-micro.sg", country="Singapore", quality_score=89.2, otif_rate_pct=88.4, risk_level=RiskLevelEnum.MEDIUM)
    db.add_all([supp_apex, supp_quantum])
    await db.flush()

    # 7. Purchase Orders
    po = PurchaseOrder(
        tenant_id=tenant_id,
        po_number="PO-2026-88904",
        supplier_id=supp_apex.id,
        warehouse_id=wh_frankfurt.id,
        status=POStatusEnum.APPROVED,
        total_amount=62500.00,
        ai_risk_assessment="Automated 3-way match verified. Zero lead-time variance predicted."
    )
    db.add(po)

    # 8. Fleet & Shipments
    truck_1 = FleetVehicle(tenant_id=tenant_id, vin="1HGCR2F83HA001234", license_plate="HH-IV-9021", model="Volvo FH Electric 500", capacity_tons=24.0, current_latitude=51.2217, current_longitude=6.7762, fuel_level_pct=92.0)
    db.add(truck_1)
    await db.flush()

    shipment_1 = Shipment(
        tenant_id=tenant_id,
        shipment_code="SHP-8842",
        origin_warehouse_id=wh_rotterdam.id,
        destination_name="Facility Central (Frankfurt)",
        destination_lat=50.1109,
        destination_lng=8.6821,
        assigned_vehicle_id=truck_1.id,
        status=ShipmentStatusEnum.IN_TRANSIT,
        delay_prediction_minutes=42
    )
    db.add(shipment_1)

    await db.commit()
    return {"success": True, "message": "Enterprise demo database successfully seeded!"}

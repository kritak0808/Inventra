from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
import uuid

from src.core.database import get_db
from src.core.security import get_tenant_id
from src.models.all_models import Product, Warehouse, StockUnit, StockMovementLedger, MovementTypeEnum
from src.services.ai_engine import InventraAIEngine

router = APIRouter(prefix="/inventory", tags=["Inventory Intelligence & Master Catalog"])

class CreateProductSchema(BaseModel):
    sku: str
    name: str
    uom: str = "UNITS"
    unit_cost: float
    unit_price: float
    reorder_point: int = 50
    safety_stock: int = 20
    lead_time_days: int = 7

class StockMovementSchema(BaseModel):
    product_id: str
    warehouse_id: str
    movement_type: MovementTypeEnum
    delta_quantity: float
    reference_code: str
    notes: str = ""

@router.get("/products")
async def get_products(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Product))
    products = result.scalars().all()
    return {"success": True, "count": len(products), "data": products}

@router.post("/products")
async def create_product(payload: CreateProductSchema, tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    product = Product(
        tenant_id=tenant_id,
        sku=payload.sku,
        name=payload.name,
        uom=payload.uom,
        unit_cost=payload.unit_cost,
        unit_price=payload.unit_price,
        reorder_point=payload.reorder_point,
        safety_stock=payload.safety_stock,
        lead_time_days=payload.lead_time_days
    )
    db.add(product)
    await db.commit()
    await db.refresh(product)
    return {"success": True, "data": product}

@router.get("/warehouses")
async def get_warehouses(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Warehouse))
    warehouses = result.scalars().all()
    return {"success": True, "count": len(warehouses), "data": warehouses}

@router.get("/stock-units")
async def get_stock_units(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(StockUnit, Product, Warehouse).join(Product, StockUnit.product_id == Product.id).join(Warehouse, StockUnit.warehouse_id == Warehouse.id))
    rows = result.all()
    data = []
    for su, prod, wh in rows:
        data.append({
            "stock_unit_id": su.id,
            "product_id": prod.id,
            "sku": prod.sku,
            "product_name": prod.name,
            "warehouse_name": wh.name,
            "warehouse_code": wh.code,
            "quantity_on_hand": su.quantity_on_hand,
            "quantity_reserved": su.quantity_reserved,
            "quantity_in_transit": su.quantity_in_transit,
            "bin_code": su.bin_code,
            "unit_cost": prod.unit_cost,
            "total_valuation": round(su.quantity_on_hand * prod.unit_cost, 2)
        })
    return {"success": True, "count": len(data), "data": data}

@router.post("/movement")
async def record_stock_movement(payload: StockMovementSchema, tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    # Fetch existing stock unit
    result = await db.execute(
        select(StockUnit).where(StockUnit.product_id == payload.product_id, StockUnit.warehouse_id == payload.warehouse_id)
    )
    stock_unit = result.scalars().first()
    
    if not stock_unit:
        stock_unit = StockUnit(
            tenant_id=tenant_id,
            product_id=payload.product_id,
            warehouse_id=payload.warehouse_id,
            quantity_on_hand=0.0
        )
        db.add(stock_unit)
        await db.flush()
        
    stock_unit.quantity_on_hand += payload.delta_quantity
    
    ledger_entry = StockMovementLedger(
        tenant_id=tenant_id,
        product_id=payload.product_id,
        warehouse_id=payload.warehouse_id,
        movement_type=payload.movement_type,
        delta_quantity=payload.delta_quantity,
        resulting_balance=stock_unit.quantity_on_hand,
        reference_code=payload.reference_code,
        notes=payload.notes
    )
    db.add(ledger_entry)
    await db.commit()
    
    return {
        "success": True,
        "message": "Double-entry stock movement recorded successfully",
        "new_balance": stock_unit.quantity_on_hand,
        "ledger_id": ledger_entry.id
    }

@router.get("/reorder-recommendations")
async def get_reorder_recommendations(tenant_id: str = Depends(get_tenant_id), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Product, StockUnit).join(StockUnit, Product.id == StockUnit.product_id))
    pairs = result.all()
    
    recommendations = []
    for prod, su in pairs:
        daily_demand = max(5.0, prod.reorder_point / 7.0)
        risk_info = InventraAIEngine.evaluate_stockout_risk(
            quantity_on_hand=su.quantity_on_hand,
            safety_stock=prod.safety_stock,
            reorder_point=prod.reorder_point,
            predicted_daily_demand=daily_demand,
            lead_time_days=prod.lead_time_days
        )
        recommendations.append({
            "sku": prod.sku,
            "product_name": prod.name,
            "quantity_on_hand": su.quantity_on_hand,
            "reorder_point": prod.reorder_point,
            "safety_stock": prod.safety_stock,
            "stockout_risk": risk_info
        })
        
    return {"success": True, "count": len(recommendations), "data": recommendations}

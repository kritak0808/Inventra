from sqlalchemy import String, Float, Integer, Boolean, ForeignKey, Text, DateTime, Enum, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
import enum
import datetime
from src.core.database import TenantAwareModel

# ==================== PHASE 5 EXECUTIVE ENUMS ====================

class SimulationTypeEnum(str, enum.Enum):
    PORT_CLOSURE = "PORT_CLOSURE"
    SUPPLIER_FAILURE = "SUPPLIER_FAILURE"
    WEATHER_DISRUPTION = "WEATHER_DISRUPTION"
    DEMAND_SPIKE = "DEMAND_SPIKE"
    FUEL_PRICE_SURGE = "FUEL_PRICE_SURGE"

class RiskCategoryEnum(str, enum.Enum):
    GEOPOLITICAL = "GEOPOLITICAL"
    FINANCIAL = "FINANCIAL"
    WEATHER = "WEATHER"
    CYBER = "CYBER"
    SUPPLIER = "SUPPLIER"
    PORT_STRIKE = "PORT_STRIKE"

# ==================== 1. EXECUTIVE COCKPIT & KPIS ====================

class ExecutiveHealthScore(TenantAwareModel):
    __tablename__ = "executive_health_scores"
    period: Mapped[str] = mapped_column(String(50), nullable=False) # e.g. 2026-Q3
    composite_health_score: Mapped[float] = mapped_column(Float, default=94.2) # 0 - 100
    otif_subscore: Mapped[float] = mapped_column(Float, default=98.4)
    inventory_holding_subscore: Mapped[float] = mapped_column(Float, default=92.0)
    vendor_risk_subscore: Mapped[float] = mapped_column(Float, default=90.5)
    esg_sustainability_subscore: Mapped[float] = mapped_column(Float, default=95.0)

class CompanyScorecard(TenantAwareModel):
    __tablename__ = "company_scorecards"
    business_unit: Mapped[str] = mapped_column(String(100), nullable=False)
    revenue_achievement_pct: Mapped[float] = mapped_column(Float, default=104.2)
    ebitda_margin_pct: Mapped[float] = mapped_column(Float, default=18.5)
    working_capital_days: Mapped[float] = mapped_column(Float, default=32.0)

class StrategicObjective(TenantAwareModel):
    __tablename__ = "strategic_objectives"
    objective_title: Mapped[str] = mapped_column(String(255), nullable=False)
    target_kpi: Mapped[str] = mapped_column(String(100), nullable=False)
    current_value: Mapped[float] = mapped_column(Float, nullable=False)
    target_value: Mapped[float] = mapped_column(Float, nullable=False)
    is_on_track: Mapped[bool] = mapped_column(Boolean, default=True)

# ==================== 2. SUPPLY CHAIN FINANCE ====================

class CostToServeModel(TenantAwareModel):
    __tablename__ = "cost_to_serve_models"
    product_category: Mapped[str] = mapped_column(String(100), nullable=False)
    procurement_cost_usd: Mapped[float] = mapped_column(Float, default=12450000.0)
    freight_transport_cost_usd: Mapped[float] = mapped_column(Float, default=2100000.0)
    warehousing_holding_cost_usd: Mapped[float] = mapped_column(Float, default=850000.0)
    total_cost_to_serve_usd: Mapped[float] = mapped_column(Float, default=15400000.0)
    margin_pct: Mapped[float] = mapped_column(Float, default=24.5)

class WorkingCapitalMetric(TenantAwareModel):
    __tablename__ = "working_capital_metrics"
    period: Mapped[str] = mapped_column(String(50), nullable=False)
    days_inventory_outstanding_dio: Mapped[float] = mapped_column(Float, default=28.5)
    days_sales_outstanding_dso: Mapped[float] = mapped_column(Float, default=34.0)
    days_payable_outstanding_dpo: Mapped[float] = mapped_column(Float, default=45.0)
    cash_conversion_cycle_days: Mapped[float] = mapped_column(Float, default=17.5) # DIO + DSO - DPO

# ==================== 3. S&OP & CONSENSUS PLANNING ====================

class SOPConsensusPlan(TenantAwareModel):
    __tablename__ = "sop_consensus_plans"
    plan_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False) # e.g. SOP-2026-Q3
    unconstrained_demand_units: Mapped[float] = mapped_column(Float, default=15000.0)
    constrained_supply_units: Mapped[float] = mapped_column(Float, default=14200.0)
    consensus_agreed_units: Mapped[float] = mapped_column(Float, default=14500.0)
    executive_approval_status: Mapped[str] = mapped_column(String(50), default="APPROVED")

# ==================== 4. DIGITAL SCENARIO SIMULATOR ====================

class SimulationScenario(TenantAwareModel):
    __tablename__ = "simulation_scenarios"
    scenario_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    simulation_type: Mapped[SimulationTypeEnum] = mapped_column(String(50), default=SimulationTypeEnum.PORT_CLOSURE)
    duration_days: Mapped[int] = mapped_column(Integer, default=14)
    impact_revenue_loss_usd: Mapped[float] = mapped_column(Float, default=420000.0)
    impact_cost_increase_usd: Mapped[float] = mapped_column(Float, default=180000.0)
    impact_otif_reduction_pct: Mapped[float] = mapped_column(Float, default=3.2)

# ==================== 5. ENTERPRISE RISK CENTER ====================

class GlobalRiskHeatmapEntry(TenantAwareModel):
    __tablename__ = "global_risk_heatmap_entries"
    region_name: Mapped[str] = mapped_column(String(100), nullable=False) # e.g. APAC - Singapore Port
    risk_category: Mapped[RiskCategoryEnum] = mapped_column(String(50), default=RiskCategoryEnum.PORT_STRIKE)
    risk_score: Mapped[float] = mapped_column(Float, default=38.5) # 0 - 100
    risk_level: Mapped[str] = mapped_column(String(20), default="MEDIUM_RISK")
    mitigation_strategy: Mapped[str] = mapped_column(Text, nullable=True)

# ==================== 6. AI DECISION & ESG INTELLIGENCE ====================

class ExecutiveReportBrief(TenantAwareModel):
    __tablename__ = "executive_report_briefs"
    report_code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    period: Mapped[str] = mapped_column(String(50), default="2026-W29")
    summary_text: Mapped[Text] = mapped_column(Text, nullable=False)
    root_cause_analysis: Mapped[Text] = mapped_column(Text, nullable=False)

class CarbonEmissionScope(TenantAwareModel):
    __tablename__ = "carbon_emission_scopes"
    period: Mapped[str] = mapped_column(String(50), default="2026-Q2")
    scope_1_direct_tons: Mapped[float] = mapped_column(Float, default=125.0) # Facility heating/fuel
    scope_2_electricity_tons: Mapped[float] = mapped_column(Float, default=85.0) # Grid power
    scope_3_supply_chain_tons: Mapped[float] = mapped_column(Float, default=340.0) # Logistics & Vendors
    total_co2_tons: Mapped[float] = mapped_column(Float, default=550.0)

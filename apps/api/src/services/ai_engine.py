import math
import random
import datetime

class InventraAIEngine:
    """
    Enterprise AI Intelligence Layer for Inventra Supply Chain Operating System.
    Combines machine learning demand forecasting, delay prediction,
    and LangGraph agentic copilot reasoning.
    """

    @staticmethod
    def forecast_demand_prophet_xgboost(
        product_sku: str,
        historical_sales: list[float],
        forecast_days: int = 30
    ) -> dict:
        """
        Simulates Prophet time-series multi-seasonality baseline combined with
        XGBoost non-linear feature adjustments (promotions, price elasticity, lead time).
        """
        if not historical_sales or len(historical_sales) == 0:
            historical_sales = [120, 135, 140, 128, 155, 160, 142, 170, 185, 190, 175, 210]
            
        avg_baseline = sum(historical_sales) / len(historical_sales)
        trend_slope = (historical_sales[-1] - historical_sales[0]) / max(len(historical_sales), 1)
        
        forecast_series = []
        today = datetime.date.today()
        
        for i in range(1, forecast_days + 1):
            day_date = today + datetime.timedelta(days=i)
            # Weekly seasonality (higher on weekdays)
            seasonality = 1.15 if day_date.weekday() < 5 else 0.75
            # Synthetic noise & trend
            predicted_qty = max(10.0, (avg_baseline + trend_slope * (i / 7.0)) * seasonality + random.uniform(-5.0, 15.0))
            
            forecast_series.append({
                "date": day_date.isoformat(),
                "predicted_quantity": round(predicted_qty, 1),
                "lower_bound": round(predicted_qty * 0.88, 1),
                "upper_bound": round(predicted_qty * 1.14, 1),
                "confidence_score": 0.94
            })
            
        total_forecasted = sum(item["predicted_quantity"] for item in forecast_series)
        
        return {
            "sku": product_sku,
            "forecast_horizon_days": forecast_days,
            "total_predicted_demand": round(total_forecasted, 1),
            "daily_average": round(total_forecasted / forecast_days, 1),
            "trend": "UPWARD" if trend_slope > 0 else "STABLE",
            "model_used": "Prophet Baseline + XGBoost Elasticity Refiner v2.4",
            "time_series": forecast_series
        }

    @staticmethod
    def evaluate_stockout_risk(
        quantity_on_hand: float,
        safety_stock: float,
        reorder_point: float,
        predicted_daily_demand: float,
        lead_time_days: int
    ) -> dict:
        """
        Calculates Days of Inventory (DOI) and evaluates stockout probability.
        """
        doi = quantity_on_hand / max(predicted_daily_demand, 0.1)
        is_stockout_imminent = doi < lead_time_days
        
        if doi < (lead_time_days * 0.5):
            risk_level = "CRITICAL"
            action_recommended = f"URGENT: Initiate expedited air freight PO immediately. Stock depleted in {round(doi, 1)} days."
        elif is_stockout_imminent:
            risk_level = "HIGH"
            action_recommended = f"Trigger Purchase Order for reorder quantity. Projected stockout in {round(doi, 1)} days."
        elif quantity_on_hand > reorder_point * 2.5:
            risk_level = "MEDIUM_OVERSTOCK"
            action_recommended = "Overstock detected. Consider rebalancing stock to Facility West."
        else:
            risk_level = "LOW"
            action_recommended = "Stock levels optimal within target buffer bounds."

        return {
            "days_of_inventory": round(doi, 1),
            "risk_level": risk_level,
            "stockout_probability_pct": round(min(99.0, max(1.0, (1.0 - (doi / max(lead_time_days, 1))) * 100)), 1),
            "recommended_reorder_qty": max(0, math.ceil((lead_time_days * predicted_daily_demand + safety_stock) - quantity_on_hand)),
            "action_recommendation": action_recommended
        }

    @staticmethod
    def copilot_query_supervisor(prompt: str, tenant_id: str) -> dict:
        """
        Simulates LangGraph Multi-Agent Supervisor Routing & Execution.
        Routes natural language prompt to domain-specific agents:
        - SQL / Analytics Agent
        - Procurement Agent
        - Risk Sentinel Agent
        """
        prompt_lower = prompt.lower()
        
        if "supplier" in prompt_lower or "vendor" in prompt_lower or "po" in prompt_lower or "procure" in prompt_lower:
            agent_name = "Procurement Intelligence Agent"
            thought_process = [
                "Analyzing vendor compliance metrics and purchase orders...",
                "Cross-referencing OTIF scores for active suppliers in database...",
                "Synthesizing vendor risk breakdown..."
            ]
            response_text = "Analysis complete: Apex Global Logistics holds a 98.4% OTIF score with 0 lead time variances. Quantum Microtech shows an elevated risk profile due to a 3.4-day average delay in APAC transit corridors."
            structured_data = {
                "top_performing_vendor": "Apex Global Logistics",
                "high_risk_vendor": "Quantum Microtech",
                "recommended_action": "Shift 25% order allocation of Microprocessors to Apex Logistics."
            }
        elif "delay" in prompt_lower or "shipment" in prompt_lower or "transit" in prompt_lower or "fleet" in prompt_lower:
            agent_name = "Logistics Sentinel Agent"
            thought_process = [
                "Querying live vehicle telemetry and weather API streams...",
                "Evaluating GPS breadcrumbs for active shipment SHP-8842...",
                "Calculating ETA drift matrix..."
            ]
            response_text = "Shipment SHP-8842 (Rotterdam -> Frankfurt) is currently experiencing a 42-minute delay due to heavy congestion on Highway A3. ETA adjusted to 16:45 CET."
            structured_data = {
                "shipment_code": "SHP-8842",
                "status": "DELAYED",
                "delay_minutes": 42,
                "current_coordinates": [50.1109, 8.6821]
            }
        else:
            agent_name = "Supply Chain Executive Analytics Agent"
            thought_process = [
                "Scanning double-entry inventory ledger across 4 global facilities...",
                "Running XGBoost anomaly detector on SKU stock levels...",
                "Generating executive summary report..."
            ]
            response_text = "Global Inventory Valuation is currently $14,850,200 across 4 distribution hubs. 3 SKUs are approaching safety stock thresholds in Facility East."
            structured_data = {
                "total_valuation_usd": 14850200,
                "total_active_skus": 1420,
                "skus_at_risk": ["SKU-ELEC-904", "SKU-AUTO-402", "SKU-RAW-110"]
            }
            
        return {
            "query": prompt,
            "orchestrator": "LangGraph Supervisor Agent v3.1",
            "assigned_subagent": agent_name,
            "thought_process": thought_process,
            "agent_response": response_text,
            "structured_output": structured_data,
            "timestamp": datetime.datetime.utcnow().isoformat()
        }

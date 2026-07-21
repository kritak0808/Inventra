import math
import random
import datetime

class ExecutiveAIEngine:
    """
    Enterprise Executive Decision Intelligence & Scenario Engine for Inventra Phase 5.
    Provides Global Health Scoring, What-If Digital Scenario Simulations, Cost-to-Serve Optimization,
    Boardroom Report Generation, and Natural Language Executive Query Processing.
    """

    @staticmethod
    def calculate_global_health_score(
        otif_pct: float = 98.4,
        inventory_holding_score: float = 92.0,
        supplier_risk_pct: float = 12.0,
        esg_score: float = 95.0
    ) -> dict:
        """
        Calculates weighted composite Global Supply Chain Health Score (0-100).
        """
        otif_contrib = otif_pct * 0.40
        inv_contrib = inventory_holding_score * 0.30
        risk_contrib = (100.0 - supplier_risk_pct) * 0.15
        esg_contrib = esg_score * 0.15

        health_score = round(otif_contrib + inv_contrib + risk_contrib + esg_contrib, 1)

        if health_score >= 90.0:
            status = "EXCELLENT_WORLD_CLASS"
            assessment = "Global supply chain operating at top 5% benchmark efficiency."
        elif health_score >= 75.0:
            status = "STABLE_GOOD"
            assessment = "Operations stable with minor inventory holding cost optimization required."
        else:
            status = "ELEVATED_RISK"
            assessment = "Supply chain stability impaired. Executive intervention recommended."

        return {
            "period": "2026-Q3 Current Telemetry",
            "global_health_score": health_score,
            "status": status,
            "subscore_breakdown": {
                "otif_delivery": round(otif_contrib, 1),
                "inventory_efficiency": round(inv_contrib, 1),
                "vendor_resilience": round(risk_contrib, 1),
                "esg_sustainability": round(esg_contrib, 1)
            },
            "executive_summary": assessment
        }

    @staticmethod
    def simulate_what_if_disruption(
        disruption_type: str,
        duration_days: int = 14,
        severity_pct: float = 50.0
    ) -> dict:
        """
        Runs Digital Scenario Simulation calculating financial loss ($ Revenue, $ EBITDA)
        and operational impact (OTIF %, DOI shift) for disruptions.
        """
        disruption_lower = disruption_type.lower()
        
        if "port" in disruption_lower or "rotterdam" in disruption_lower:
            rev_loss = 420000.0 * (duration_days / 14.0) * (severity_pct / 50.0)
            cost_increase = 180000.0 * (duration_days / 14.0)
            otif_impact = -3.2 * (severity_pct / 50.0)
            justification = f"Port closure of {duration_days} days causes container vessel idling and air-freight premium rerouting."
        elif "supplier" in disruption_lower or "failure" in disruption_lower:
            rev_loss = 650000.0 * (duration_days / 14.0)
            cost_increase = 240000.0 * (duration_days / 14.0)
            otif_impact = -5.4
            justification = f"Primary MCU supplier outage of {duration_days} days depletes safety buffers and forces dual-source spot purchasing."
        elif "fuel" in disruption_lower or "price" in disruption_lower:
            rev_loss = 50000.0
            cost_increase = 310000.0 * (severity_pct / 50.0)
            otif_impact = -0.5
            justification = f"Fuel price surge (+{severity_pct}%) increases road freight landed cost per ton-mile."
        else:
            rev_loss = 250000.0
            cost_increase = 100000.0
            otif_impact = -1.5
            justification = "General weather disruption causing regional transit delays."

        return {
            "scenario_title": f"What-If Simulation: {disruption_type.upper()} ({duration_days} Days)",
            "simulation_parameters": {
                "disruption_type": disruption_type,
                "duration_days": duration_days,
                "severity_pct": severity_pct
            },
            "financial_impact": {
                "projected_revenue_loss_usd": round(rev_loss, 2),
                "extra_operating_cost_usd": round(cost_increase, 2),
                "net_ebitda_impact_usd": round(-(rev_loss + cost_increase), 2)
            },
            "operational_impact": {
                "otif_reduction_pct": round(otif_impact, 1),
                "days_inventory_outstanding_shift": +4.2
            },
            "ai_recommended_mitigation": justification
        }

    @staticmethod
    def generate_boardroom_report() -> dict:
        """
        Generates structured Executive Briefing and Boardroom Report.
        """
        today = datetime.date.today().isoformat()
        
        return {
            "report_title": "Inventra Executive Supply Chain Board Briefing",
            "date": today,
            "period": "2026-W29",
            "global_health_score": 94.2,
            "executive_summary": "Global supply chain performance remains robust with 98.4% network OTIF delivery and $420k in identified spend savings opportunities.",
            "top_strategic_action_items": [
                "Finalize multi-year preferred contract with Apex Global Logistics.",
                "Execute ABC/XYZ dynamic slotting in Facility Central to reduce picker travel by 32.5%.",
                "Mitigate Quantum Microtech 39-day contract auto-renewal notice."
            ],
            "risk_matrix_summary": "1 High-Risk Supplier (Quantum Microtech), 1 Moderate Port Congestion (Rotterdam)."
        }

    @staticmethod
    def process_executive_nl_query(prompt: str) -> dict:
        """
        Processes C-suite executive natural language queries.
        """
        prompt_lower = prompt.lower()
        
        if "what if" in prompt_lower or "rotterdam" in prompt_lower or "closure" in prompt_lower:
            sim = ExecutiveAIEngine.simulate_what_if_disruption("Port of Rotterdam Closure", duration_days=14)
            return {
                "intent": "WHAT_IF_DIGITAL_SIMULATION",
                "simulation_results": sim,
                "summary": "14-day Port of Rotterdam closure projects $420k revenue loss and $180k freight rerouting cost."
            }
        elif "cost to serve" in prompt_lower or "finance" in prompt_lower or "margin" in prompt_lower:
            return {
                "intent": "COST_TO_SERVE_FINANCE",
                "category": "Microelectronics & ICs",
                "total_cost_to_serve_usd": 15400000.0,
                "gross_margin_pct": 24.5,
                "summary": "Cost-to-serve for Microelectronics is $15.4M with a 24.5% gross margin. Working Capital Cash Conversion Cycle is 17.5 days."
            }
        else:
            report = ExecutiveAIEngine.generate_boardroom_report()
            return {
                "intent": "EXECUTIVE_BOARD_REPORT",
                "report": report,
                "summary": report["executive_summary"]
            }

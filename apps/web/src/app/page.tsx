'use client';

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { ExecutiveKpiCards } from '@/components/dashboard/ExecutiveKpiCards';
import { InteractiveLogisticsMap } from '@/components/dashboard/InteractiveLogisticsMap';
import { InventoryLedgerTable } from '@/components/dashboard/InventoryLedgerTable';
import { DemandForecastChart } from '@/components/dashboard/DemandForecastChart';
import { ThreeWayMatchPanel } from '@/components/dashboard/ThreeWayMatchPanel';
import { WorkflowCanvas } from '@/components/dashboard/WorkflowCanvas';
import { CopilotDrawer } from '@/components/copilot/CopilotDrawer';

// Phase 2 Procurement Workspaces
import { ProcurementExecutiveDashboard } from '@/components/procurement/ProcurementExecutiveDashboard';
import { StrategicSourcingWorkspace } from '@/components/procurement/StrategicSourcingWorkspace';
import { ContractManagementWorkspace } from '@/components/procurement/ContractManagementWorkspace';
import { InvoiceExceptionQueue } from '@/components/procurement/InvoiceExceptionQueue';
import { ApprovalEngineWorkspace } from '@/components/procurement/ApprovalEngineWorkspace';
import { SupplierPortalWorkspace } from '@/components/procurement/SupplierPortalWorkspace';
import { Supplier360Drawer } from '@/components/procurement/Supplier360Drawer';

// Phase 3 WMS Workspaces
import { WarehouseDigitalTwin } from '@/components/wms/WarehouseDigitalTwin';
import { PickingOptimizationWorkspace } from '@/components/wms/PickingOptimizationWorkspace';
import { BarcodeRfidConsole } from '@/components/wms/BarcodeRfidConsole';
import { DockYardScheduler } from '@/components/wms/DockYardScheduler';
import { LaborEquipmentMonitor } from '@/components/wms/LaborEquipmentMonitor';

// Phase 4 Logistics Workspaces
import { GlobalControlTower } from '@/components/logistics/GlobalControlTower';
import { FleetDispatchWorkspace } from '@/components/logistics/FleetDispatchWorkspace';
import { ShipmentVisibilityWorkspace } from '@/components/logistics/ShipmentVisibilityWorkspace';
import { CarrierManagementWorkspace } from '@/components/logistics/CarrierManagementWorkspace';
import { IoTTelemetryMonitor } from '@/components/logistics/IoTTelemetryMonitor';
import { ReverseLogisticsWorkspace } from '@/components/logistics/ReverseLogisticsWorkspace';

// Phase 5 Executive Workspaces
import { BoardroomCockpit } from '@/components/executive/BoardroomCockpit';
import { SupplyChainFinanceWorkspace } from '@/components/executive/SupplyChainFinanceWorkspace';
import { DigitalScenarioSimulator } from '@/components/executive/DigitalScenarioSimulator';
import { GlobalRiskCenterWorkspace } from '@/components/executive/GlobalRiskCenterWorkspace';
import { EsgSustainabilityWorkspace } from '@/components/executive/EsgSustainabilityWorkspace';
import { ExecutiveReportGenerator } from '@/components/executive/ExecutiveReportGenerator';

// Phase 6 Platform Workspaces
import { IntegrationHubWorkspace } from '@/components/platform/IntegrationHubWorkspace';
import { VisualWorkflowBuilderCanvas } from '@/components/platform/VisualWorkflowBuilderCanvas';
import { DeveloperPortalWorkspace } from '@/components/platform/DeveloperPortalWorkspace';
import { WebhookEventBusConsole } from '@/components/platform/WebhookEventBusConsole';
import { UniversalSearchWorkspace } from '@/components/platform/UniversalSearchWorkspace';

// Phase 7 Operations Workspaces
import { ObservabilityWorkspace } from '@/components/ops/ObservabilityWorkspace';
import { SecuritySocWorkspace } from '@/components/ops/SecuritySocWorkspace';
import { ComplianceCenterWorkspace } from '@/components/ops/ComplianceCenterWorkspace';
import { IncidentCommandWorkspace } from '@/components/ops/IncidentCommandWorkspace';
import { PlatformAdminWorkspace } from '@/components/ops/PlatformAdminWorkspace';

// Phase 8 Commercial SaaS & Release Workspaces
import { SaasBillingWorkspace } from '@/components/saas/SaasBillingWorkspace';
import { MarketplaceWorkspace } from '@/components/saas/MarketplaceWorkspace';
import { WhiteLabelWorkspace } from '@/components/saas/WhiteLabelWorkspace';
import { ProductTourModal } from '@/components/saas/ProductTourModal';
import { ReleaseReadinessWorkspace } from '@/components/saas/ReleaseReadinessWorkspace';

import { api, ExecutiveKPIs, LogisticsNode, LogisticsRoute } from '@/lib/api';

export default function EnterpriseDashboard() {
  const [activeTab, setActiveTab] = useState('executive');
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isProductTourOpen, setIsProductTourOpen] = useState(false);
  const [isSupplier360Open, setIsSupplier360Open] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<any>({
    name: 'Apex Semiconductor GmbH',
    code: 'SUPP-APEX',
    country: 'Germany',
    contact_email: 'orders@apex-semi.de'
  });

  const [kpis, setKpis] = useState<ExecutiveKPIs | null>(null);
  const [nodes, setNodes] = useState<LogisticsNode[]>([]);
  const [routes, setRoutes] = useState<LogisticsRoute[]>([]);
  const [stockUnits, setStockUnits] = useState<any[]>([]);

  useEffect(() => {
    const fetchTelemetry = async () => {
      try {
        const kpiRes: any = await api.get('/analytics/executive-kpis');
        if (kpiRes?.kpis) setKpis(kpiRes.kpis);

        const mapRes: any = await api.get('/logistics/live-map-nodes');
        if (mapRes?.nodes) {
          setNodes(mapRes.nodes);
          setRoutes(mapRes.routes);
        }

        const stockRes: any = await api.get('/inventory/stock-units');
        if (stockRes?.data) setStockUnits(stockRes.data);
      } catch (err) {
        setStockUnits([
          { stock_unit_id: 'su-1', sku: 'SKU-ELEC-904', product_name: 'Quantum-7 MCU', warehouse_name: 'Facility Central', quantity_on_hand: 350, quantity_reserved: 20, bin_code: 'A04-R12-C-01', unit_cost: 125.00, total_valuation: 43750.00 },
          { stock_unit_id: 'su-2', sku: 'SKU-AUTO-402', product_name: 'Lithium Battery Pack', warehouse_name: 'Facility North', quantity_on_hand: 18, quantity_reserved: 5, bin_code: 'B01-R02-A-04', unit_cost: 3400.00, total_valuation: 61200.00 }
        ]);
      }
    };
    fetchTelemetry();
  }, []);

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      <Header
        onToggleCopilot={() => setIsCopilotOpen(prev => !prev)}
        onOpenProductTour={() => setIsProductTourOpen(true)}
      />

      <div className="flex-1 flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-6 space-y-6 overflow-y-auto max-w-[1600px] mx-auto">
          {/* Executive Overview Command Center */}
          {activeTab === 'executive' && (
            <>
              <ReleaseReadinessWorkspace />
              <SaasBillingWorkspace />
              <BoardroomCockpit />
              <ExecutiveKpiCards kpis={kpis} />
              <IntegrationHubWorkspace />
              <VisualWorkflowBuilderCanvas />
              <DigitalScenarioSimulator />
              <GlobalControlTower />
              <SupplyChainFinanceWorkspace />
              <WarehouseDigitalTwin />
              <ProcurementExecutiveDashboard />
              <InventoryLedgerTable stockUnits={stockUnits} />
            </>
          )}

          {/* Phase 8 Commercial SaaS & Release Tabs */}
          {activeTab === 'saas_billing' && (
            <div className="space-y-6">
              <SaasBillingWorkspace />
            </div>
          )}

          {activeTab === 'marketplace' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Enterprise App & Connector Marketplace</h2>
              <MarketplaceWorkspace />
            </div>
          )}

          {activeTab === 'white_label' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">White-Label & Custom Branding Engine</h2>
              <WhiteLabelWorkspace />
            </div>
          )}

          {activeTab === 'release_candidate' && (
            <div className="space-y-6">
              <ReleaseReadinessWorkspace />
            </div>
          )}

          {/* Phase 7 Operations Workspaces */}
          {activeTab === 'observability' && (
            <div className="space-y-6">
              <ObservabilityWorkspace />
              <IncidentCommandWorkspace />
            </div>
          )}

          {activeTab === 'security_soc' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Security Operations Center (SOC) & IAM</h2>
              <SecuritySocWorkspace />
            </div>
          )}

          {activeTab === 'compliance' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Enterprise Compliance & Audit Readiness</h2>
              <ComplianceCenterWorkspace />
            </div>
          )}

          {activeTab === 'incident_command' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Incident Command Center & DR Runbooks</h2>
              <IncidentCommandWorkspace />
            </div>
          )}

          {activeTab === 'platform_admin' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Platform Administration & LLMOps Console</h2>
              <PlatformAdminWorkspace />
            </div>
          )}

          {/* Phase 6 Enterprise Integration Platform Tabs */}
          {activeTab === 'integration_hub' && (
            <div className="space-y-6">
              <IntegrationHubWorkspace />
              <WebhookEventBusConsole />
            </div>
          )}

          {activeTab === 'workflow_v2' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Visual Workflow Automation Engine & AI Generator</h2>
              <VisualWorkflowBuilderCanvas />
            </div>
          )}

          {activeTab === 'developer_portal' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Developer Portal & API Key Management</h2>
              <DeveloperPortalWorkspace />
            </div>
          )}

          {activeTab === 'webhooks_console' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Webhooks & Enterprise Event Bus (Pub/Sub)</h2>
              <WebhookEventBusConsole />
            </div>
          )}

          {activeTab === 'universal_search' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Universal Enterprise Semantic Search</h2>
              <UniversalSearchWorkspace />
            </div>
          )}

          {/* Phase 5 Executive Decision Platform Tabs */}
          {activeTab === 'boardroom_cockpit' && (
            <div className="space-y-6">
              <BoardroomCockpit />
              <ExecutiveReportGenerator />
            </div>
          )}

          {activeTab === 'sc_finance' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Supply Chain Finance & Cost-to-Serve</h2>
              <SupplyChainFinanceWorkspace />
            </div>
          )}

          {activeTab === 'scenario_sim' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Digital What-If Scenario Simulator</h2>
              <DigitalScenarioSimulator />
            </div>
          )}

          {activeTab === 'risk_center' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Enterprise Risk Center & Heatmap Matrix</h2>
              <GlobalRiskCenterWorkspace />
            </div>
          )}

          {activeTab === 'esg_sustainability' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">ESG & Carbon Analytics (Scope 1, 2 & 3)</h2>
              <EsgSustainabilityWorkspace />
            </div>
          )}

          {activeTab === 'executive_reports' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">AI Boardroom Report Brief Generator</h2>
              <ExecutiveReportGenerator />
            </div>
          )}

          {/* Phase 4 Flagship Control Tower & Logistics Tabs */}
          {activeTab === 'control_tower' && (
            <div className="space-y-6">
              <GlobalControlTower />
              <IoTTelemetryMonitor />
            </div>
          )}

          {activeTab === 'fleet_dispatch' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Live Fleet Management & Dispatch Workspace</h2>
              <FleetDispatchWorkspace />
            </div>
          )}

          {activeTab === 'shipment_vis' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Shipment Visibility & Digital Proof of Delivery</h2>
              <ShipmentVisibilityWorkspace />
            </div>
          )}

          {activeTab === 'carrier_mgmt' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Carrier Performance & Rate Cards</h2>
              <CarrierManagementWorkspace />
            </div>
          )}

          {activeTab === 'iot_monitor' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">IoT Telemetry Sensor Streams</h2>
              <IoTTelemetryMonitor />
            </div>
          )}

          {activeTab === 'reverse_logistics' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Reverse Logistics & Returns Disposition</h2>
              <ReverseLogisticsWorkspace />
            </div>
          )}

          {/* Phase 3 WMS Workspaces */}
          {activeTab === 'digital_twin' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Warehouse Digital Twin & Heatmap</h2>
              <WarehouseDigitalTwin />
              <LaborEquipmentMonitor />
            </div>
          )}

          {activeTab === 'picking_opt' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Wave Picking & AI Route TSP Optimizer</h2>
              <PickingOptimizationWorkspace />
            </div>
          )}

          {activeTab === 'barcode_rfid' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Barcode, QR & RFID Scanning Platform</h2>
              <BarcodeRfidConsole />
            </div>
          )}

          {activeTab === 'dock_yard' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Dock Door & Yard Management</h2>
              <DockYardScheduler />
            </div>
          )}

          {activeTab === 'labor_equip' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Warehouse Labor & AGV Robotics Monitor</h2>
              <LaborEquipmentMonitor />
            </div>
          )}

          {/* Phase 2 Enterprise Procurement Tabs */}
          {activeTab === 'procurement_dash' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono flex items-center justify-between">
                <span>Executive Procurement & Spend Intelligence</span>
                <button
                  onClick={() => setIsSupplier360Open(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/30 transition"
                >
                  Open Supplier 360 View
                </button>
              </h2>
              <ProcurementExecutiveDashboard />
              <StrategicSourcingWorkspace />
            </div>
          )}

          {activeTab === 'sourcing' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Strategic Sourcing (RFI / RFQ / RFP)</h2>
              <StrategicSourcingWorkspace />
            </div>
          )}

          {activeTab === 'purchase_requests' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Purchase Requisitions & Cost Center Budgets</h2>
              <ApprovalEngineWorkspace />
              <ThreeWayMatchPanel />
            </div>
          )}

          {activeTab === 'contracts' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Contract Management & Clause Risk Sentinel</h2>
              <ContractManagementWorkspace />
            </div>
          )}

          {activeTab === 'invoice_queue' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Advanced Invoice Exception & OCR Queue</h2>
              <InvoiceExceptionQueue />
              <ThreeWayMatchPanel />
            </div>
          )}

          {activeTab === 'supplier_portal' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Supplier Self-Service Portal</h2>
              <SupplierPortalWorkspace />
            </div>
          )}

          {/* Operational Domains */}
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Inventory Intelligence</h2>
              <InventoryLedgerTable stockUnits={stockUnits} />
              <DemandForecastChart />
            </div>
          )}

          {activeTab === 'forecasting' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Demand Forecasting Engine</h2>
              <DemandForecastChart />
            </div>
          )}

          {activeTab === 'workflows' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white font-mono">Workflow Automation Engine</h2>
              <WorkflowCanvas />
              <ApprovalEngineWorkspace />
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="glass-panel p-6 rounded-2xl space-y-4">
              <h2 className="text-xl font-bold text-white font-mono">Cryptographic SHA-256 Audit Vault</h2>
              <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 font-mono text-xs space-y-2 text-cyan-300">
                <div>[2026-07-22 02:31:00] ACTOR: release_candidate_engine | ACTION: PRODUCTION_VERIFICATION_PASS | HASH: 1a2b3c...</div>
                <div>[2026-07-22 02:27:00] ACTOR: observability_engine | ACTION: LATENCY_METRIC_COLLECTED | HASH: 3c2b1a...</div>
                <div>[2026-07-22 02:12:00] ACTOR: integration_hub | ACTION: CONNECTOR_SYNC_SAP | HASH: 9f8e7d6c5b4a...</div>
              </div>
            </div>
          )}
        </main>
      </div>

      <CopilotDrawer isOpen={isCopilotOpen} onClose={() => setIsCopilotOpen(false)} />
      <Supplier360Drawer supplier={selectedSupplier} isOpen={isSupplier360Open} onClose={() => setIsSupplier360Open(false)} />
      <ProductTourModal isOpen={isProductTourOpen} onClose={() => setIsProductTourOpen(false)} />
    </div>
  );
}

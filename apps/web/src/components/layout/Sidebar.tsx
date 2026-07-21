'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  Boxes, 
  ShoppingCart, 
  Truck, 
  TrendingUp, 
  GitBranch, 
  ShieldCheck,
  BrainCircuit,
  Target,
  FileText,
  FileSearch,
  Building2,
  Radio,
  Route,
  QrCode,
  Calendar,
  Users,
  Globe,
  Navigation,
  Award,
  RotateCcw,
  Sliders,
  DollarSign,
  ShieldAlert,
  Leaf,
  GitPullRequest,
  Code,
  Search,
  Server,
  Activity,
  Lock,
  AlertTriangle,
  Cpu,
  ShoppingBag,
  Palette,
  Terminal
} from 'lucide-react';

export interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'executive', label: 'Executive Overview', icon: LayoutDashboard, badge: 'Live' },
    { id: 'saas_billing', label: 'Commercial SaaS & Billing', icon: DollarSign, badge: 'Stripe' },
    { id: 'marketplace', label: 'App Marketplace', icon: ShoppingBag, badge: 'Store' },
    { id: 'white_label', label: 'White-Label Branding', icon: Palette, badge: 'Theme' },
    { id: 'release_candidate', label: 'Release Candidate 1.0', icon: Terminal, badge: '100%' },
    { id: 'observability', label: 'Observability Center', icon: Activity, badge: 'Datadog' },
    { id: 'security_soc', label: 'Security SOC Center', icon: ShieldCheck, badge: 'SOC' },
    { id: 'compliance', label: 'Compliance & Audit', icon: Award, badge: 'SOC2' },
    { id: 'incident_command', label: 'Incident Command & DR', icon: AlertTriangle, badge: 'PagerDuty' },
    { id: 'platform_admin', label: 'Platform Admin & LLMOps', icon: Cpu, badge: 'Flags' },
    { id: 'integration_hub', label: 'Integration Hub', icon: Server, badge: 'Connectors' },
    { id: 'workflow_v2', label: 'Visual Workflow Engine', icon: GitBranch, badge: 'Automation' },
    { id: 'developer_portal', label: 'Developer Portal', icon: Code, badge: 'API Keys' },
    { id: 'webhooks_console', label: 'Webhooks & Event Bus', icon: Radio, badge: 'DLQ' },
    { id: 'universal_search', label: 'Universal Semantic Search', icon: Search, badge: 'Vector' },
    { id: 'boardroom_cockpit', label: 'Boardroom Cockpit', icon: Award, badge: 'C-Suite' },
    { id: 'sc_finance', label: 'Supply Chain Finance', icon: DollarSign, badge: 'Cost' },
    { id: 'scenario_sim', label: 'What-If Simulator', icon: Sliders, badge: 'Sim' },
    { id: 'risk_center', label: 'Enterprise Risk Center', icon: ShieldAlert, badge: 'Heatmap' },
    { id: 'esg_sustainability', label: 'ESG & Carbon Analytics', icon: Leaf, badge: 'Scope 3' },
    { id: 'executive_reports', label: 'AI Board Brief Generator', icon: FileText, badge: 'Report' },
    { id: 'control_tower', label: 'Global Control Tower', icon: Globe, badge: 'Flagship' },
    { id: 'fleet_dispatch', label: 'Fleet Dispatch Board', icon: Truck, badge: 'Telematics' },
    { id: 'shipment_vis', label: 'Shipment Visibility & POD', icon: Navigation, badge: 'GPS' },
    { id: 'carrier_mgmt', label: 'Carrier Rate Matrix', icon: Award, badge: 'OTIF' },
    { id: 'iot_monitor', label: 'IoT Telemetry Sensors', icon: Radio, badge: 'Sensors' },
    { id: 'reverse_logistics', label: 'Reverse Logistics', icon: RotateCcw, badge: 'Returns' },
    { id: 'digital_twin', label: 'Digital Twin Canvas', icon: Radio, badge: '2D/3D' },
    { id: 'picking_opt', label: 'Wave Picking & TSP', icon: Route, badge: 'Routes' },
    { id: 'barcode_rfid', label: 'Barcode & RFID Console', icon: QrCode, badge: 'GS1' },
    { id: 'dock_yard', label: 'Dock & Yard Scheduler', icon: Calendar, badge: 'Docks' },
    { id: 'labor_equip', label: 'Labor & AGV Robotics', icon: Users, badge: 'AGV' },
    { id: 'procurement_dash', label: 'Procurement Dashboard', icon: ShoppingCart, badge: 'Spend' },
    { id: 'sourcing', label: 'Strategic Sourcing', icon: Target, badge: 'RFQ' },
    { id: 'purchase_requests', label: 'Purchase Requisitions', icon: FileText, badge: 'PR' },
    { id: 'contracts', label: 'Contract Management', icon: ShieldCheck, badge: 'CLM' },
    { id: 'invoice_queue', label: 'Invoice Exception Queue', icon: FileSearch, badge: 'OCR' },
    { id: 'supplier_portal', label: 'Supplier Portal View', icon: Building2, badge: 'Vendor' },
    { id: 'inventory', label: 'Inventory Intelligence', icon: Boxes, badge: 'Ledger' },
    { id: 'forecasting', label: 'Demand Forecasting', icon: TrendingUp, badge: 'ML AI' },
    { id: 'workflows', label: 'Workflow Engine', icon: GitBranch, badge: 'Nodes' },
    { id: 'audit', label: 'Audit Vault', icon: ShieldCheck, badge: 'SHA-256' },
  ];

  return (
    <aside className="w-64 border-r border-slate-800/80 bg-navy-950/80 backdrop-blur-md flex flex-col justify-between p-4 min-h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        <div className="px-3 text-[11px] font-bold text-slate-500 uppercase tracking-widest font-mono">
          Command Domains
        </div>

        <nav className="space-y-1 overflow-y-auto max-h-[calc(100vh-14rem)] pr-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/10 text-cyan-300 border border-cyan-500/40 shadow-lg glow-cyan'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                }`}
              >
                <div className="flex items-center space-x-2.5 truncate">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                  <span className="truncate">{item.label}</span>
                </div>
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded font-mono shrink-0 ${
                    isActive
                      ? 'bg-cyan-500/30 text-cyan-200 font-bold'
                      : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {item.badge}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* System Health Card */}
      <div className="glass-panel p-3 rounded-xl space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
            <BrainCircuit className="w-3.5 h-3.5 text-cyan-400" />
            Release v1.0.0-RC1
          </span>
          <span className="text-[10px] text-emerald-400 font-mono">100% READY</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
          <div className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full rounded-full w-[100%]" />
        </div>
        <p className="text-[9px] text-slate-400">All 8 Platform Phases Verified</p>
      </div>
    </aside>
  );
};

'use client';

import React from 'react';
import { GitPullRequest, CheckCircle2, ShieldCheck, RefreshCw, Zap, Server, Key } from 'lucide-react';

export const IntegrationHubWorkspace: React.FC = () => {
  const connectors = [
    { code: 'SAP-S4HANA', name: 'SAP S/4HANA ERP', type: 'ERP', auth: 'OAuth2 / mTLS', status: 'CONNECTED', health: '99.9% Uptime', sync: '2 mins ago' },
    { code: 'ORACLE-FUSION', name: 'Oracle Procurement Cloud', type: 'ERP', auth: 'OAuth2 JWT', status: 'CONNECTED', health: '99.9% Uptime', sync: '4 mins ago' },
    { code: 'SALESFORCE', name: 'Salesforce CRM', type: 'CRM', auth: 'OAuth2 PKCE', status: 'CONNECTED', health: '100% Uptime', sync: 'Just now' },
    { code: 'SHOPIFY', name: 'Shopify Plus E-Commerce', type: 'E-COMMERCE', auth: 'API Key', status: 'CONNECTED', health: '99.8% Uptime', sync: '1 min ago' },
    { code: 'SLACK', name: 'Slack Enterprise Grid', type: 'COMMUNICATION', auth: 'Bot Token', status: 'CONNECTED', health: '100% Uptime', sync: 'Just now' },
    { code: 'SFTP-STORAGE', name: 'Secure SFTP Document Hub', type: 'STORAGE', auth: 'SSH Key', status: 'CONNECTED', health: '99.9% Uptime', sync: '7 mins ago' }
  ];

  return (
    <div className="glass-panel p-6 rounded-2xl space-y-6 border border-cyan-500/40 glow-cyan">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2">
            ENTERPRISE INTEGRATION HUB & NATIVE CONNECTORS
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono border border-cyan-500/40">
              MULESOFT / BOOMI PARITY
            </span>
          </h2>
          <p className="text-xs text-slate-400">Pre-built connectors for ERP, CRM, E-Commerce, Logistics, and Communication platform sync</p>
        </div>
        <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 text-slate-950 text-xs font-bold transition flex items-center gap-1.5 glow-cyan">
          <Server className="w-4 h-4" /> Add New Integration Connector
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {connectors.map((c, idx) => (
          <div key={idx} className="glass-panel p-4 rounded-xl space-y-3 font-mono text-xs border border-slate-800">
            <div className="flex justify-between items-center">
              <span className="font-bold text-white text-sm">{c.name}</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                {c.status}
              </span>
            </div>

            <div className="text-slate-400 text-[11px] font-sans">Type: {c.type} | Auth: {c.auth}</div>

            <div className="flex justify-between items-center pt-2 border-t border-slate-800 text-[10px]">
              <span className="text-cyan-400">{c.health}</span>
              <span className="text-slate-500">Synced: {c.sync}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

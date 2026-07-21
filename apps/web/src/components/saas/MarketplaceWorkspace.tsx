'use client';

import React from 'react';
import { ShoppingBag, CheckCircle2, Download, Star, ShieldCheck } from 'lucide-react';

export const MarketplaceWorkspace: React.FC = () => {
  const apps = [
    { code: 'SAP-S4HANA-CONN', name: 'SAP S/4HANA ERP Connector', category: 'CONNECTOR', rating: 4.9, installs: '1,240 installs', status: 'INSTALLED' },
    { code: 'ORACLE-PROC-CONN', name: 'Oracle Procurement Cloud Sync', category: 'CONNECTOR', rating: 4.8, installs: '890 installs', status: 'INSTALLED' },
    { code: 'SHOPIFY-PLUS-SYNC', name: 'Shopify Plus E-Commerce Sync', category: 'CONNECTOR', rating: 4.9, installs: '2,100 installs', status: 'INSTALLED' },
    { code: 'SLACK-BOT-NOTIFIER', name: 'Slack Procurement Bot Notifier', category: 'COMMUNICATION', rating: 5.0, installs: '3,400 installs', status: 'INSTALLED' }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-cyan-400" />
            Enterprise App & Connector Marketplace
          </h3>
          <p className="text-xs text-slate-400 font-sans">Pre-built connectors, workflow automation blueprints, and AI prompt templates</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/30">
          4 Installed Extensions
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {apps.map((a, idx) => (
          <div key={idx} className="glass-panel p-4 rounded-xl space-y-2 border border-slate-800">
            <div className="flex justify-between items-center">
              <span className="font-bold text-white text-xs">{a.name}</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                {a.status}
              </span>
            </div>
            <div className="flex items-center space-x-3 text-slate-400 text-[10px]">
              <span className="text-amber-400 font-bold flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400" /> {a.rating}</span>
              <span>{a.installs}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

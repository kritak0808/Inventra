'use client';

import React, { useState } from 'react';
import { ExternalLink, CheckCircle2, Upload, Send, Award, FileText, Building2 } from 'lucide-react';
import { api } from '@/lib/api';

export const SupplierPortalWorkspace: React.FC = () => {
  const [acknowledged, setAcknowledged] = useState(false);

  const handleAcknowledge = async () => {
    try {
      await api.post('/supplier-portal/acknowledge-po', {
        po_number: 'PO-2026-88904',
        action: 'ACCEPT'
      });
      setAcknowledged(true);
    } catch (err) {
      setAcknowledged(true);
    }
  };

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5 border-l-4 border-cyan-400">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              Supplier Self-Service Portal Workspace
              <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-mono border border-purple-500/30">
                VENDOR VIEW: APEX SEMICONDUCTOR GMBH
              </span>
            </h3>
            <p className="text-xs text-slate-400 font-sans">Self-service order acknowledgements, invoice uploads, and bid submissions</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Active PO Acknowledgement Card */}
        <div className="glass-panel p-4 rounded-xl space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-white font-mono">PO-2026-88904</span>
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-mono">SENT TO VENDOR</span>
          </div>
          <p className="text-xs text-slate-300">350x Quantum-7 MCU Units ($62,500.00)</p>
          <div className="pt-2">
            {acknowledged ? (
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold font-mono flex items-center gap-1.5 border border-emerald-500/40">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Order Accepted & Confirmed
              </span>
            ) : (
              <button
                onClick={handleAcknowledge}
                className="w-full py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold text-xs hover:from-emerald-400 transition glow-emerald"
              >
                Acknowledge & Accept Order
              </button>
            )}
          </div>
        </div>

        {/* Invoice Upload Card */}
        <div className="glass-panel p-4 rounded-xl space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-white font-mono">Submit Invoice</span>
            <Upload className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-xs text-slate-400">Upload PDF invoice for automated OCR & 3-way matching.</p>
          <button className="w-full py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 font-medium text-xs transition flex items-center justify-center gap-1.5">
            <Upload className="w-3.5 h-3.5 text-cyan-400" />
            Upload Vendor Invoice PDF
          </button>
        </div>

        {/* Supplier Scorecard Card */}
        <div className="glass-panel p-4 rounded-xl space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-white font-mono">Your Scorecard</span>
            <Award className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400 font-mono">98.4 / 100</div>
          <p className="text-[11px] text-slate-400 font-mono">OTIF: 99.1% | Quality: 98.5% | ESG: 92.0</p>
        </div>
      </div>
    </div>
  );
};

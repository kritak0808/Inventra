'use client';

import React, { useState } from 'react';
import { X, Building2, ShieldCheck, AlertTriangle, FileText, DollarSign, Award, Clock, MapPin, Mail, Phone, ExternalLink } from 'lucide-react';

interface Supplier360DrawerProps {
  supplier: any;
  isOpen: boolean;
  onClose: () => void;
}

export const Supplier360Drawer: React.FC<Supplier360DrawerProps> = ({ supplier, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !supplier) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[600px] bg-navy-950/95 backdrop-blur-2xl border-l border-slate-800 z-50 flex flex-col justify-between shadow-2xl transition-all">
      {/* Header */}
      <div className="p-5 border-b border-slate-800 bg-navy-900/80 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold glow-cyan">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              {supplier.name}
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono border border-emerald-500/30">
                PREFERRED VENDOR
              </span>
            </h3>
            <p className="text-xs text-slate-400 font-mono">Code: {supplier.code} | Country: {supplier.country}</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 bg-navy-950 px-5 text-xs font-medium font-mono text-slate-400 space-x-4">
        {['overview', 'compliance', 'scorecard', 'contracts', 'activity'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 capitalize border-b-2 transition ${
              activeTab === tab ? 'border-cyan-400 text-cyan-300 font-bold' : 'border-transparent hover:text-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
        {activeTab === 'overview' && (
          <>
            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-3">
              <div className="glass-panel p-3 rounded-xl">
                <span className="text-slate-400 text-[10px] font-mono">OTIF Rate</span>
                <div className="text-lg font-bold text-emerald-400 font-mono">99.1%</div>
              </div>
              <div className="glass-panel p-3 rounded-xl">
                <span className="text-slate-400 text-[10px] font-mono">Quality Score</span>
                <div className="text-lg font-bold text-cyan-400 font-mono">98.5 / 100</div>
              </div>
              <div className="glass-panel p-3 rounded-xl">
                <span className="text-slate-400 text-[10px] font-mono">Risk Level</span>
                <div className="text-lg font-bold text-emerald-300 font-mono">LOW</div>
              </div>
            </div>

            {/* Contact & Banking Info */}
            <div className="glass-panel p-4 rounded-xl space-y-3">
              <h4 className="font-bold text-white text-xs uppercase tracking-wider text-cyan-400">Primary Contact & Banking</h4>
              <div className="grid grid-cols-2 gap-3 text-slate-300">
                <div>
                  <span className="text-slate-500 block text-[10px]">Contact Person:</span>
                  <span className="font-semibold text-white">Dr. Klaus Weber (VP Sales)</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Email:</span>
                  <span className="font-mono text-cyan-300">{supplier.contact_email}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Tax ID / VAT:</span>
                  <span className="font-mono text-slate-300">DE-819204910</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Bank IBAN:</span>
                  <span className="font-mono text-slate-300">DE89370400440532013000</span>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'compliance' && (
          <div className="space-y-3">
            <div className="glass-panel p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div>
                  <h4 className="font-bold text-white">ISO 9001:2015 Quality Certificate</h4>
                  <p className="text-[10px] text-slate-400 font-mono">Expires: 2027-12-31 | Status: Verified</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">VALID</span>
            </div>
            <div className="glass-panel p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div>
                  <h4 className="font-bold text-white">Global ESG & Carbon Neutrality Report</h4>
                  <p className="text-[10px] text-slate-400 font-mono">Score: 92/100 | Verified by EcoVadis</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">VALID</span>
            </div>
          </div>
        )}

        {activeTab === 'scorecard' && (
          <div className="glass-panel p-4 rounded-xl space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider text-cyan-400">Quarterly Scorecard Performance</h4>
            <div className="space-y-2 font-mono text-xs">
              <div className="flex justify-between text-slate-300">
                <span>On-Time Delivery Rate:</span>
                <span className="text-emerald-400 font-bold">99.1%</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Goods Inspection Quality Pass:</span>
                <span className="text-cyan-400 font-bold">98.5%</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Price Competitiveness Score:</span>
                <span className="text-purple-400 font-bold">94.0 / 100</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

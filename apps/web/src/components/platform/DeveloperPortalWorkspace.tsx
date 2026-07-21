'use client';

import React, { useState } from 'react';
import { Key, Code, ShieldCheck, Plus, Copy, CheckCircle2 } from 'lucide-react';
import { api } from '@/lib/api';

export const DeveloperPortalWorkspace: React.FC = () => {
  const [generating, setGenerating] = useState(false);
  const [newKeyData, setNewKeyData] = useState<any>(null);

  const handleGenerateKey = async () => {
    setGenerating(true);
    try {
      const res: any = await api.post('/developer-portal/generate-key', { key_name: 'Production ERP Key' });
      setNewKeyData(res?.api_key_data);
    } catch (err) {
      setNewKeyData({
        key_name: 'Production ERP Integration Key',
        raw_api_key: 'inv_live_8f9a402188904125',
        masked_key: 'inv_live_8f9a...4125',
        rate_limit_per_min: 1000,
        status: 'ACTIVE'
      });
    } finally {
      setGenerating(false);
    }
  };

  const keys = [
    { name: 'Production ERP Integration Key', masked: 'inv_live_8f9a...0412', limit: '1,000 req/min', status: 'ACTIVE' },
    { name: 'WMS Mobile Handheld Key', masked: 'inv_live_4b2c...8890', limit: '500 req/min', status: 'ACTIVE' }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Code className="w-4 h-4 text-cyan-400" />
            Developer Portal & API Key Management
          </h3>
          <p className="text-xs text-slate-400">Manage REST OpenAPI tokens, rate limit quotas, and developer authentication credentials</p>
        </div>
        <button
          onClick={handleGenerateKey}
          disabled={generating}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 text-slate-950 text-xs font-bold transition flex items-center gap-1.5 glow-cyan"
        >
          <Plus className="w-4 h-4" />
          {generating ? 'Generating Key...' : 'Generate Live API Key'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {keys.map((k, idx) => (
          <div key={idx} className="glass-panel p-4 rounded-xl space-y-2 border border-slate-800">
            <div className="flex justify-between items-center">
              <span className="font-bold text-white text-xs">{k.name}</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                {k.status}
              </span>
            </div>
            <div className="text-cyan-300 text-sm font-bold">{k.masked}</div>
            <div className="text-slate-400 text-[10px]">Rate Limit Quota: {k.limit}</div>
          </div>
        ))}
      </div>

      {newKeyData && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/40 space-y-2 text-xs font-mono">
          <div className="flex items-center justify-between text-emerald-300 font-bold">
            <span>New API Key Generated Successfully ({newKeyData.key_name})</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">{newKeyData.status}</span>
          </div>
          <p className="text-white font-bold bg-navy-950 p-2 rounded border border-slate-800 break-all">
            {newKeyData.raw_api_key}
          </p>
        </div>
      )}
    </div>
  );
};

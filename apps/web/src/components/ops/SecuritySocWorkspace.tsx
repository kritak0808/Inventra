'use client';

import React from 'react';
import { ShieldCheck, ShieldAlert, Key, Lock, UserCheck, AlertTriangle } from 'lucide-react';

export const SecuritySocWorkspace: React.FC = () => {
  const threats = [
    { code: 'SEC-8840', title: 'Geo-IP Suspicious Login Blocked', ip: '198.51.100.42', severity: 'MEDIUM', status: 'AUTO_MITIGATED' },
    { code: 'SEC-8841', title: 'MFA Enforcement Rule Active', ip: 'Internal IAM', severity: 'LOW', status: 'ENFORCED' }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Security Operations Center (SOC) & IAM Governance
          </h3>
          <p className="text-xs text-slate-400">Microsoft Defender / Okta parity for threat sentinels, SAML 2.0 SSO, and brute-force protection</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30">
          Threat Level: LOW / NORMAL
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {threats.map((t, idx) => (
          <div key={idx} className="glass-panel p-4 rounded-xl space-y-2 border border-slate-800">
            <div className="flex justify-between items-center">
              <span className="font-bold text-white text-xs">{t.code} — {t.title}</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                {t.status}
              </span>
            </div>
            <div className="text-slate-400 text-[10px]">Source IP: {t.ip} | Severity: {t.severity}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

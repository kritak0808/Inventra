'use client';

import React from 'react';
import { Palette, Globe, Upload, CheckCircle2 } from 'lucide-react';

export const WhiteLabelWorkspace: React.FC = () => {
  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Palette className="w-4 h-4 text-cyan-400" />
            White-Label & Custom Branding Engine
          </h3>
          <p className="text-xs text-slate-400 font-sans">Custom logos, primary color themes, custom CNAME domains, and email templates</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/30">
          Domain: supplychain.inventra.ai
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        <div className="glass-panel p-4 rounded-xl space-y-2 border border-slate-800">
          <span className="text-slate-400 text-[10px] block">Tenant Organization Name</span>
          <div className="text-white font-bold text-sm">Inventra Enterprise AI</div>
        </div>

        <div className="glass-panel p-4 rounded-xl space-y-2 border border-slate-800">
          <span className="text-slate-400 text-[10px] block">Primary Accent Theme</span>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-cyan-500 border border-white" />
            <span className="text-cyan-300 font-bold">Cyan Glassmorphism (#06b6d4)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

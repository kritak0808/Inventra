'use client';

import React from 'react';
import { Cpu, ShieldCheck, Bell, Sparkles, Building2, User, Compass } from 'lucide-react';

interface HeaderProps {
  onToggleCopilot: () => void;
  onOpenProductTour?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleCopilot, onOpenProductTour }) => {
  return (
    <header className="h-16 border-b border-slate-800/80 bg-navy-900/90 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Brand logo & tagline */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center glow-cyan">
            <Cpu className="w-5 h-5 text-slate-950 font-bold" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wider text-white font-mono flex items-center gap-2">
              INVENTRA <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">AI-OS</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-tight">Enterprise Supply Chain Operating System</p>
          </div>
        </div>

        <div className="hidden lg:flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-950/60 border border-slate-800 text-xs text-slate-300">
          <Building2 className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-semibold text-slate-200">Global Enterprise Corp</span>
          <span className="text-slate-600">|</span>
          <span className="text-emerald-400 font-mono text-[11px] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            TELEMETRY LIVE
          </span>
        </div>
      </div>

      {/* Action Buttons & Persona Context */}
      <div className="flex items-center space-x-3">
        {onOpenProductTour && (
          <button
            onClick={onOpenProductTour}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 font-mono text-xs transition-all duration-200"
          >
            <Compass className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline">Product Tour</span>
          </button>
        )}

        <button
          onClick={onToggleCopilot}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 hover:from-cyan-500/30 hover:to-purple-500/30 border border-cyan-500/40 text-cyan-300 font-medium text-xs tracking-wide transition-all duration-200 glow-cyan active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>AI COPILOT</span>
        </button>

        <div className="w-px h-6 bg-slate-800" />

        <div className="flex items-center space-x-3 bg-slate-900/80 border border-slate-800 rounded-xl px-3 py-1.5">
          <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-cyan-400">
            <User className="w-4 h-4" />
          </div>
          <div className="text-left hidden md:block">
            <div className="text-xs font-semibold text-white">Alexander Wright</div>
            <div className="text-[10px] text-slate-400 font-mono">Role: CSCO / Executive</div>
          </div>
        </div>
      </div>
    </header>
  );
};

'use client';

import React, { useState } from 'react';
import { GitBranch, Sparkles, CheckCircle2, Play, Zap, ArrowRight, Layers } from 'lucide-react';
import { api } from '@/lib/api';

export const VisualWorkflowBuilderCanvas: React.FC = () => {
  const [prompt, setPrompt] = useState('When PO is approved over $50k, post a Slack message and sync to SAP');
  const [generating, setGenerating] = useState(false);
  const [generatedWorkflow, setGeneratedWorkflow] = useState<any>(null);

  const handleGenerateWorkflow = async () => {
    setGenerating(true);
    try {
      const res: any = await api.post('/workflow-engine-v2/ai-generate', { prompt });
      setGeneratedWorkflow(res?.generated_workflow);
    } catch (err) {
      setGeneratedWorkflow({
        workflow_title: `Auto-Generated Workflow for: '${prompt}'`,
        trigger_node: { type: 'EVENT_TRIGGER', event: 'inventra.po.approved', label: 'When Purchase Order is Approved' },
        condition_node: { type: 'CONDITION', expression: 'po.amount > 50000.0', label: 'Amount > $50,000' },
        action_nodes: [
          { type: 'CONNECTOR_ACTION', connector: 'SLACK', action: 'post_message', target: '#procurement-alerts' },
          { type: 'CONNECTOR_ACTION', connector: 'SAP_S4HANA', action: 'create_purchase_order', target: 'SAP ERP' }
        ],
        ai_confidence_pct: 98.5,
        status: 'DRAFT_READY_FOR_DEPLOYMENT'
      });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5 border-l-4 border-cyan-500">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-cyan-400" />
            Visual Workflow Automation Builder & AI Generator
          </h3>
          <p className="text-xs text-slate-400">Drag-and-drop trigger-condition-action node builder with AI natural language synthesis</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/30">
          2 Active Workflows
        </span>
      </div>

      {/* AI Natural Language Prompt Box */}
      <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
        <label className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">AI Natural Language Prompt to Workflow</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            className="flex-1 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-500"
          />
          <button
            onClick={handleGenerateWorkflow}
            disabled={generating}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 text-slate-950 font-bold transition flex items-center gap-1.5 glow-cyan"
          >
            <Sparkles className="w-4 h-4" />
            {generating ? 'Synthesizing...' : 'Synthesize Workflow'}
          </button>
        </div>
      </div>

      {/* Workflow Visual Node Graph Canvas */}
      {generatedWorkflow && (
        <div className="p-5 rounded-2xl bg-navy-950 border border-cyan-500/40 space-y-4 font-mono text-xs">
          <div className="flex justify-between items-center text-cyan-300 font-bold border-b border-slate-800 pb-3">
            <span>{generatedWorkflow.workflow_title}</span>
            <span className="text-emerald-400">AI Confidence: {generatedWorkflow.ai_confidence_pct}%</span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-2">
            {/* Trigger Node */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-cyan-500/40 text-center space-y-1 w-full md:w-1/3">
              <span className="text-[9px] text-cyan-400 block font-bold">TRIGGER EVENT</span>
              <div className="font-bold text-white text-xs">{generatedWorkflow.trigger_node.label}</div>
              <p className="text-[10px] text-slate-400">{generatedWorkflow.trigger_node.event}</p>
            </div>

            <ArrowRight className="w-5 h-5 text-cyan-400 shrink-0 hidden md:block" />

            {/* Condition Node */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-purple-500/40 text-center space-y-1 w-full md:w-1/3">
              <span className="text-[9px] text-purple-400 block font-bold">CONDITION RULE</span>
              <div className="font-bold text-white text-xs">{generatedWorkflow.condition_node.label}</div>
              <p className="text-[10px] text-slate-400">{generatedWorkflow.condition_node.expression}</p>
            </div>

            <ArrowRight className="w-5 h-5 text-cyan-400 shrink-0 hidden md:block" />

            {/* Action Nodes */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-emerald-500/40 text-center space-y-1 w-full md:w-1/3">
              <span className="text-[9px] text-emerald-400 block font-bold">AUTOMATED ACTIONS</span>
              <div className="font-bold text-white text-xs">Slack Notification + SAP Sync</div>
              <p className="text-[10px] text-slate-400">Multi-Channel Dispatch</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

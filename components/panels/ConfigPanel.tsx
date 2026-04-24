
import React, { useState, useEffect } from 'react';
import { 
  X, 
  Trash2, 
  Settings, 
  Plus,
  Trash,
  ChevronDown,
  Activity,
  User,
  Calendar,
  Shield,
  Cpu,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import useWorkflowStore from '../../store/workflowStore';
import { AutomationAction } from '../../types/workflow';
import { mockApi } from '../../api/workflowApi';

export const ConfigPanel = () => {
  const { 
    selectedNodeId, 
    nodes, 
    updateNodeData, 
    deleteNode, 
    setSelectedNodeId 
  } = useWorkflowStore();
  
  const selectedNode = nodes.find(n => n.id === selectedNodeId);
  
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [loadingAutomations, setLoadingAutomations] = useState(false);

  useEffect(() => {
    if (selectedNode?.type === 'automation') {
      setLoadingAutomations(true);
      mockApi.getAutomations().then(data => {
        setAutomations(data);
        setLoadingAutomations(false);
      });
    }
  }, [selectedNode?.type]);

  if (!selectedNode) return null;

  const data = selectedNode.data;
  const update = (field: string, value: any) => {
    updateNodeData(selectedNode.id, { [field]: value });
  };

  const renderMetadataEditor = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Metadata</label>
        <button 
          onClick={() => update('metadata', [...(data.metadata || []), { key: '', value: '' }])}
          className="p-1 hover:bg-slate-800 rounded transition-colors text-blue-500"
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>
      <div className="space-y-2">
        {data.metadata?.map((m: any, i: number) => (
          <div key={i} className="flex gap-2">
            <input 
              placeholder="Key" 
              value={m.key} 
              onChange={(e) => {
                const newMeta = [...data.metadata];
                newMeta[i].key = e.target.value;
                update('metadata', newMeta);
              }}
              className="w-1/2 p-1.5 bg-slate-950 border-slate-800 text-[11px]" 
            />
            <input 
              placeholder="Value" 
              value={m.value} 
              onChange={(e) => {
                const newMeta = [...data.metadata];
                newMeta[i].value = e.target.value;
                update('metadata', newMeta);
              }}
              className="w-1/2 p-1.5 bg-slate-950 border-slate-800 text-[11px]" 
            />
            <button 
              onClick={() => update('metadata', data.metadata.filter((_: any, idx: number) => idx !== i))}
              className="text-slate-600 hover:text-red-500"
            >
              <Trash className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <motion.aside
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      className="w-96 bg-slate-900 border-l border-slate-800 flex flex-col h-full z-30 shadow-2xl"
    >
      <div className="p-6 border-b border-slate-800/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20">
            <Settings className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white leading-none">Node Properties</h2>
            <p className="text-[10px] text-slate-500 mt-1 font-mono uppercase">{selectedNode.id}</p>
          </div>
        </div>
        <button 
          onClick={() => setSelectedNodeId(null)}
          className="p-2 hover:bg-slate-800 rounded-full text-slate-400"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
        {/* General Info */}
        <section className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Display Title</label>
            <div className="relative">
              <Activity className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
              <input 
                value={data.label} 
                onChange={(e) => update('label', e.target.value)}
                className="w-full pl-9"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Description</label>
            <textarea 
              value={data.description} 
              onChange={(e) => update('description', e.target.value)}
              className="w-full min-h-[80px]"
            />
          </div>
        </section>

        {/* Dynamic Fields */}
        <section className="space-y-4 pt-4 border-t border-slate-800/50">
          {selectedNode.type === 'start' && renderMetadataEditor()}

          {selectedNode.type === 'task' && (
            <>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none block mb-2">Configuration</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    placeholder="Assignee User/Group"
                    value={data.assignee} 
                    onChange={(e) => update('assignee', e.target.value)}
                    className="w-full pl-10"
                  />
                </div>
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="date"
                  value={data.dueDate} 
                  onChange={(e) => update('dueDate', e.target.value)}
                  className="w-full pl-10"
                />
              </div>
            </>
          )}

          {selectedNode.type === 'approval' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Gate Detail</label>
                <div className="relative">
                  <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
                  <input 
                    placeholder="Approver Role (e.g. Finance)"
                    value={data.approverRole} 
                    onChange={(e) => update('approverRole', e.target.value)}
                    className="w-full pl-10 border-amber-500/20 focus:border-amber-500"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Auto-Approve Threshold (%)</label>
                <div className="flex items-center gap-3">
                  <input 
                    type="range" 
                    min="0" max="100" 
                    value={data.autoApproveThreshold || 80}
                    onChange={(e) => update('autoApproveThreshold', parseInt(e.target.value))}
                    className="flex-1 accent-amber-500 bg-transparent"
                  />
                  <span className="text-xs font-mono font-bold text-amber-500">{data.autoApproveThreshold || 80}%</span>
                </div>
              </div>
            </div>
          )}

          {selectedNode.type === 'automation' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Action Logic</label>
                <div className="relative group">
                  <Cpu className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-500" />
                  <select 
                    value={data.actionId}
                    onChange={(e) => update('actionId', e.target.value)}
                    className="w-full pl-10 appearance-none bg-slate-950 border-indigo-500/20 focus:border-indigo-500"
                  >
                    <option value="">Select an automation...</option>
                    {automations.map(a => (
                      <option key={a.id} value={a.id}>{a.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 pointer-events-none group-hover:text-slate-400 transition-colors" />
                </div>
                {loadingAutomations && <div className="text-[10px] text-indigo-400 animate-pulse">Fetching library...</div>}
              </div>
              
              {data.actionId && (
                <div className="p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/10 space-y-3">
                  <span className="text-[9px] font-bold text-indigo-400/80 uppercase tracking-wider">Params</span>
                  {automations.find(a => a.id === data.actionId)?.params.map(param => (
                    <div key={param} className="space-y-1">
                      <div className="text-[10px] text-slate-500 font-mono capitalize">{param.replace('_', ' ')}</div>
                      <input 
                        className="w-full bg-slate-950 border-slate-800 text-xs py-1"
                        value={data.parameters?.[param] || ''}
                        onChange={(e) => update('parameters', { ...data.parameters, [param]: e.target.value })}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {selectedNode.type === 'end' && (
            <div className="space-y-4">
               <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Completion Message</label>
                <input 
                  value={data.endMessage} 
                  onChange={(e) => update('endMessage', e.target.value)}
                  className="w-full border-slate-700"
                  placeholder="Success! All tasks cleared."
                />
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-800/30 rounded-xl">
                 <span className="text-xs text-slate-300">Generate Summary Result</span>
                 <input 
                    type="checkbox" 
                    checked={data.showSummary}
                    onChange={(e) => update('showSummary', e.target.checked)}
                    className="w-4 h-4 accent-blue-500"
                  />
              </div>
            </div>
          )}
        </section>
      </div>

      <div className="p-6 border-t border-slate-800/50 bg-slate-950/20">
         <div className="flex gap-3">
            <button 
              onClick={() => deleteNode(selectedNode.id)}
              className="flex-1 py-3 bg-slate-800 text-slate-400 rounded-xl text-xs font-bold hover:bg-red-500/10 hover:text-red-500 transition-all flex items-center justify-center gap-2 group"
            >
              <Trash2 className="w-4 h-4 transition-transform group-hover:scale-110" />
              Remove
            </button>
            <button 
              onClick={() => setSelectedNodeId(null)}
              className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20"
            >
              Apply Config
            </button>
         </div>
      </div>
    </motion.aside>
  );
};

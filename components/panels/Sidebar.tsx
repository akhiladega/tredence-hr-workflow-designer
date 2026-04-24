
import React, { useState } from 'react';
import { 
  Play, 
  MousePointer2, 
  ShieldCheck, 
  Cpu, 
  Flag,
  Info,
  Layers,
  ChevronRight,
  Search
} from 'lucide-react';
import { motion } from 'motion/react';
import { WorkflowNodeType } from '../../types/workflow';
import useWorkflowStore from '../../store/workflowStore';

/**
 * Standard palette definition with explicit Tailwind-safe colors.
 * This is a best practice for engineering maturity when working with dynamic UI themes.
 */
const PALETTE: { type: WorkflowNodeType; label: string; icon: any; color: 'emerald' | 'blue' | 'amber' | 'indigo' | 'slate'; desc: string }[] = [
  { type: 'start', label: 'Trigger', icon: Play, color: 'emerald', desc: 'Entry point for logic' },
  { type: 'task', label: 'Manual Task', icon: MousePointer2, color: 'blue', desc: 'Assign to a human' },
  { type: 'approval', label: 'Approval', icon: ShieldCheck, color: 'amber', desc: 'Decision gatekeeper' },
  { type: 'automation', label: 'Service', icon: Cpu, color: 'indigo', desc: 'AI or API execution' },
  { type: 'end', label: 'Termination', icon: Flag, color: 'slate', desc: 'Process exit point' },
];

const COLOR_MAP = {
  emerald: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  blue: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  amber: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  slate: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
};

/**
 * Sidebar: Component palette for the workflow designer.
 * Features drag-and-drop support and a component search filter.
 */
export const Sidebar = () => {
  const addNode = useWorkflowStore((state) => state.addNode);
  const [search, setSearch] = useState('');

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const filteredPalette = PALETTE.filter(item => 
    item.label.toLowerCase().includes(search.toLowerCase()) || 
    item.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <aside className="w-80 bg-slate-900 border-r border-slate-800 flex flex-col h-full relative z-30 shadow-2xl">
      <div className="p-6 border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-md sticky top-0 z-20">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight text-white">Tredence</h1>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">Architect v3.0</div>
          </div>
        </div>

        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text"
            placeholder="Search nodes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border-slate-800 text-xs font-medium focus:border-blue-500/50"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 pt-6 scrollbar-hide">
        <section>
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em]">Components</h3>
            <div className="w-4 h-max py-0.5 px-1 bg-slate-800 rounded font-mono text-[8px] text-slate-500">
              {filteredPalette.length}
            </div>
          </div>
          
          <div className="grid gap-3">
            {filteredPalette.map((item) => (
              <motion.div
                key={item.type}
                whileHover={{ x: 4 }}
                className="group relative cursor-grab active:cursor-grabbing"
                onDragStart={(event) => onDragStart(event, item.type)}
                draggable
                onClick={() => addNode(item.type)}
              >
                <div className={`
                  flex items-start gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 
                  hover:bg-slate-800/80 hover:border-slate-600 hover:shadow-2xl transition-all
                  relative overflow-hidden
                `}>
                  <div className={`
                    p-2.5 rounded-xl ${COLOR_MAP[item.color]} 
                    group-hover:scale-110 transition-transform shadow-inner border
                  `}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-bold text-slate-100">{item.label}</div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-700 group-hover:text-slate-500 transition-colors" />
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{item.desc}</div>
                  </div>
                </div>
              </motion.div>
            ))}

            {filteredPalette.length === 0 && (
              <div className="px-4 py-12 text-center text-slate-600 italic text-xs border-2 border-dashed border-slate-800 rounded-2xl">
                No matching components found
              </div>
            )}
          </div>
        </section>

        <div className="p-5 rounded-2xl bg-slate-800/20 border border-slate-800/50">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-500">
               <Info className="w-4 h-4" />
            </div>
            <h4 className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Canvas Guide</h4>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed italic">
            Drag components or click to add. Use handles to create execution logic flows. Delete nodes with [Back] or [Del].
          </p>
        </div>
      </div>

      <div className="p-4 bg-slate-900/50 backdrop-blur-md border-t border-slate-800/50 sticky bottom-0">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/40 border border-slate-800/60 shadow-inner">
          <div className="w-9 h-9 rounded-full bg-slate-950 flex items-center justify-center p-0.5 border border-slate-800">
            <div className="w-full h-full rounded-full bg-indigo-600 flex items-center justify-center text-[10px] font-black text-white">AI</div>
          </div>
          <div>
            <div className="text-[10px] font-extrabold text-slate-200 uppercase tracking-tight">System Ready</div>
            <div className="text-[9px] text-slate-500 font-medium italic">V3.0 Production Engine</div>
          </div>
        </div>
      </div>
    </aside>
  );
};


import React, { memo } from 'react';
import { Play } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const StartNode = memo(({ data, selected }: any) => {
  return (
    <BaseNode 
      title={data.label} 
      subtitle="Input Trigger" 
      icon={<Play className="w-5 h-5 fill-current" />} 
      color="emerald"
      selected={selected}
      isStart
    >
      <div className="flex flex-wrap gap-1">
        {data.metadata?.length > 0 ? (
          data.metadata.slice(0, 2).map((m: any, i: number) => (
            <span key={i} className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[8px] font-bold border border-emerald-500/20">
              {m.key}: {m.value}
            </span>
          ))
        ) : (
          <span className="text-[10px] text-slate-500 italic">No metadata set</span>
        )}
      </div>
    </BaseNode>
  );
});

export const TaskNode = memo(({ data, selected }: any) => {
  return (
    <BaseNode 
      title={data.label} 
      subtitle="Manual Activity" 
      icon={<Play className="w-5 h-5 rotate-90" />} 
      color="blue"
      selected={selected}
    >
      <div className="space-y-1">
        <div className="text-[10px] text-slate-400">Assignee: <span className="text-slate-200 font-medium">{data.assignee || 'Unassigned'}</span></div>
        {data.dueDate && <div className="text-[10px] text-slate-400">Due: <span className="text-slate-200 font-medium">{data.dueDate}</span></div>}
      </div>
    </BaseNode>
  );
});

import { ShieldCheck, Cpu, Flag } from 'lucide-react';

export const ApprovalNode = memo(({ data, selected }: any) => {
  return (
    <BaseNode 
      title={data.label} 
      subtitle="Gatekeeper" 
      icon={<ShieldCheck className="w-5 h-5" />} 
      color="amber"
      selected={selected}
    >
      <div className="text-[10px] text-slate-400">Role: <span className="text-amber-500 font-bold">{data.approverRole || 'Any Admin'}</span></div>
    </BaseNode>
  );
});

export const AutomationNode = memo(({ data, selected }: any) => {
  return (
    <BaseNode 
      title={data.label} 
      subtitle="AI Service" 
      icon={<Cpu className="w-5 h-5" />} 
      color="indigo"
      selected={selected}
    >
      <div className="px-2 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded text-[10px] text-indigo-400 font-mono">
        {data.actionId || 'generic_action'}
      </div>
    </BaseNode>
  );
});

export const EndNode = memo(({ data, selected }: any) => {
  return (
    <BaseNode 
      title={data.label} 
      subtitle="Termination" 
      icon={<Flag className="w-5 h-5" />} 
      color="slate"
      selected={selected}
      isEnd
    >
      <p className="text-[10px] text-slate-500 italic leading-tight">
        {data.endMessage || 'End of process reached.'}
      </p>
    </BaseNode>
  );
});

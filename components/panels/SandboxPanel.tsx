
import React, { useState } from 'react';
import { 
  Play, 
  Terminal, 
  ChevronUp, 
  ChevronDown, 
  Trash2,
  CheckCircle,
  AlertCircle,
  Clock,
  Zap,
  LayoutGrid
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import useWorkflowStore from '../../store/workflowStore';
import { mockApi } from '../../api/workflowApi';
import { workflowUtils } from '../../utils/workflowUtils';

export const SandboxPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { 
    nodes, 
    edges, 
    simulationLogs, 
    setSimulationLogs, 
    setIsSimulating, 
    isSimulating,
    updateNodeData 
  } = useWorkflowStore();

  const handleRun = async () => {
    const { isValid, errors } = workflowUtils.validate(nodes, edges);
    
    if (!isValid) {
      const errorLogs = errors.map(err => ({
        timestamp: new Date().toLocaleTimeString(),
        nodeId: 'system',
        nodeLabel: 'Validation',
        message: err,
        type: 'error' as const
      }));
      setSimulationLogs(errorLogs);
      setIsOpen(true);
      return;
    }

    setIsSimulating(true);
    setIsOpen(true);
    setSimulationLogs([{
      timestamp: new Date().toLocaleTimeString(),
      nodeId: 'system',
      nodeLabel: 'Compiler',
      message: 'Serializing graph and initializing execution engine...',
      type: 'info'
    }]);

    const result = await mockApi.simulateWorkflow(nodes, edges);
    
    if (result.success) {
      setSimulationLogs(result.logs);
      // Update nodes to show "completed" status visually if we wanted to
      result.logs.forEach(log => {
        if (log.nodeId !== 'system') {
           updateNodeData(log.nodeId, { status: 'completed' });
        }
      });
    } else {
      const errLogs = result.errors.map(err => ({
        timestamp: new Date().toLocaleTimeString(),
        nodeId: 'error',
        nodeLabel: 'Simulation Failed',
        message: err,
        type: 'error' as const
      }));
      setSimulationLogs(errLogs);
    }
    
    setIsSimulating(false);
  };

  return (
    <div className={`
      fixed bottom-0 left-80 right-0 z-40 transition-all duration-500 ease-in-out
      ${isOpen ? 'h-80' : 'h-14'}
      ${nodes.length === 0 ? 'translate-y-full' : 'translate-y-0'}
    `}>
      {/* Header / Tab */}
      <div className="h-14 bg-slate-900/80 backdrop-blur-xl border-t border-slate-800 flex items-center justify-between px-6 shadow-2xl relative">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors group flex-1 h-full"
        >
          <div className="p-1.5 rounded-lg bg-slate-800 group-hover:bg-slate-700 transition-colors">
            {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Execution Sandbox</span>
          
          <div className="h-4 w-px bg-slate-800 mx-2" />
          
          <div className="flex items-center gap-2">
            <Zap className={`w-3.5 h-3.5 ${simulationLogs.length > 0 ? 'text-blue-500' : 'text-slate-600'}`} />
            <span className="text-[10px] text-slate-500 font-mono italic">
              {simulationLogs.length} events logged
            </span>
          </div>
        </button>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setSimulationLogs([])}
            className="p-2 text-slate-500 hover:text-red-400 transition-colors"
            title="Clear Logs"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          
          <button 
            onClick={handleRun}
            disabled={isSimulating}
            className={`
              flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all
              ${isSimulating 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 active:scale-95'
              }
            `}
          >
            {isSimulating ? (
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 border-2 border-slate-500 border-t-transparent rounded-full animate-spin" />
                Simulating...
              </div>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                Run Workflow
              </>
            )}
          </button>
        </div>
      </div>

      {/* Logs View */}
      <div className="h-[calc(20rem-3.5rem)] bg-slate-950/90 backdrop-blur-md overflow-y-auto p-4 scrollbar-thin">
        <div className="max-w-4xl mx-auto space-y-2">
          {simulationLogs.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center py-12 text-slate-600 opacity-30">
               <Terminal className="w-12 h-12 mb-4" />
               <p className="text-sm font-mono tracking-widest uppercase italic">Console Idle - Awaiting Execution</p>
            </div>
          ) : (
            simulationLogs.map((log, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`
                  flex gap-4 p-3 rounded-xl border border-slate-800/50 items-start
                  ${log.type === 'error' ? 'bg-red-500/5 border-red-500/20' : 'bg-slate-900/40'}
                  hover:bg-slate-800/20 transition-colors
                `}
              >
                <div className="flex flex-col items-center">
                   <div className="text-[9px] font-mono text-slate-600 mb-1">{log.timestamp}</div>
                   <div className="w-0.5 h-6 bg-slate-800" />
                </div>
                
                <div className={`
                  p-1.5 rounded-lg shrink-0 mt-1
                  ${log.type === 'error' ? 'bg-red-500/10 text-red-500' : 
                    log.type === 'success' ? 'bg-emerald-500/10 text-emerald-500' : 
                    'bg-blue-500/10 text-blue-500'
                  }
                `}>
                  {log.type === 'error' ? <AlertCircle className="w-3.5 h-3.5" /> : 
                   log.type === 'success' ? <CheckCircle className="w-3.5 h-3.5" /> : 
                   <Clock className="w-3.5 h-3.5" />}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{log.nodeLabel}</span>
                    <div className="px-1.5 py-0.5 rounded bg-slate-800 text-[8px] font-mono text-slate-500 uppercase tracking-tighter">
                      {log.nodeId}
                    </div>
                  </div>
                  <p className={`text-xs ${log.type === 'error' ? 'text-red-400' : 'text-slate-300'} font-medium leading-relaxed`}>
                     {log.message}
                  </p>
                </div>
              </motion.div>
            ))
          )}
          <div className="h-8" /> {/* Spacer */}
        </div>
      </div>
    </div>
  );
};


import React from 'react';
import { 
  Undo2, 
  Redo2, 
  Download, 
  Upload, 
  Trash2, 
  PlayCircle,
  FileJson,
  Plus
} from 'lucide-react';
import useWorkflowStore from '../../store/workflowStore';
import { workflowUtils } from '../../utils/workflowUtils';

export const Toolbar = () => {
  const { 
    undo, 
    redo, 
    historyIndex, 
    history, 
    nodes, 
    edges, 
    clearWorkflow, 
    importWorkflow,
    addNode
  } = useWorkflowStore();

  const handleExport = () => {
    const data = workflowUtils.exportWorkflow(nodes, edges);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tredence-workflow-${Date.now()}.json`;
    link.click();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.nodes && data.edges) {
          importWorkflow(data);
        }
      } catch (err) {
        alert('Invalid workflow file');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="h-16 px-6 bg-slate-900 border-b border-slate-800 flex items-center justify-between z-20">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800">
          <button 
            disabled={historyIndex <= 0}
            onClick={undo}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
            title="Undo"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button 
            disabled={historyIndex >= history.length - 1}
            onClick={redo}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
            title="Redo"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        <div className="h-6 w-px bg-slate-800" />

        <div className="flex items-center gap-2">
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-slate-300 hover:bg-slate-800 border border-slate-800 transition-all"
          >
            <Download className="w-4 h-4" /> Export
          </button>
          <label className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-slate-300 hover:bg-slate-800 border border-slate-800 transition-all cursor-pointer">
            <Upload className="w-4 h-4" /> Import
            <input type="file" onChange={handleImport} className="hidden" accept=".json" />
          </label>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={clearWorkflow}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-red-500/80 hover:bg-red-500/10 hover:text-red-500 transition-all"
        >
          <Trash2 className="w-4 h-4" /> Reset
        </button>
        <button 
          onClick={() => addNode('start')}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg text-xs font-bold hover:bg-slate-700 transition-all shadow-lg"
        >
          <Plus className="w-4 h-4" /> Quick Node
        </button>
      </div>
    </div>
  );
};

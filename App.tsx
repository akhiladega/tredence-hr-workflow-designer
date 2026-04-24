
import React from 'react';
import { ReactFlowProvider } from 'reactflow';
import { Sidebar } from './components/panels/Sidebar';
import { Toolbar } from './components/panels/Toolbar';
import { WorkflowCanvas } from './components/WorkflowCanvas';
import { ConfigPanel } from './components/panels/ConfigPanel';
import { SandboxPanel } from './components/panels/SandboxPanel';
import { AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <div className="flex flex-col h-screen w-screen bg-slate-950 overflow-hidden font-sans">
      <ReactFlowProvider>
        {/* Top Header/Toolbar */}
        <Toolbar />
        
        <div className="flex flex-1 overflow-hidden relative">
          {/* Node Palette */}
          <Sidebar />

          {/* Core Engine Area */}
          <main className="flex-1 relative flex flex-col min-w-0 bg-slate-900 shadow-inner">
            <WorkflowCanvas />
            <SandboxPanel />
          </main>

          {/* Contextual Properties Panel */}
          <AnimatePresence>
            <ConfigPanel />
          </AnimatePresence>
        </div>
      </ReactFlowProvider>
    </div>
  );
}

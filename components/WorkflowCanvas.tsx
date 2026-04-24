
import React, { useCallback, useRef, useState } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap, 
  BackgroundVariant,
  ReactFlowInstance,
  Panel
} from 'reactflow';
import 'reactflow/dist/style.css';
import useWorkflowStore from '../store/workflowStore';
import { 
  StartNode, 
  TaskNode, 
  ApprovalNode, 
  AutomationNode, 
  EndNode 
} from './nodes/NodeDefinitions';
import { WorkflowNodeType } from '../types/workflow';
import { workflowUtils } from '../utils/workflowUtils';
import { AlertCircle, CheckCircle2, LayoutGrid } from 'lucide-react';

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automation: AutomationNode,
  end: EndNode,
};

export const WorkflowCanvas = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [rfInstance, setRfInstance] = useState<ReactFlowInstance | null>(null);
  
  const { 
    nodes, 
    edges, 
    onNodesChange, 
    onEdgesChange, 
    onConnect, 
    addNode, 
    setSelectedNodeId,
    selectedNodeId 
  } = useWorkflowStore();

  // Validation results for the status indicator
  const { isValid, errors } = workflowUtils.validate(nodes, edges);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      if (!reactFlowWrapper.current || !rfInstance) return;

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const type = event.dataTransfer.getData('application/reactflow') as WorkflowNodeType;

      if (!type) return;

      const position = rfInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      addNode(type, position);
    },
    [rfInstance, addNode]
  );

  return (
    <div className="flex-1 h-full relative" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setRfInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeClick={(_, node) => setSelectedNodeId(node.id)}
        onPaneClick={() => setSelectedNodeId(null)}
        nodeTypes={nodeTypes}
        fitView
        className="bg-[#0F172A]"
        snapToGrid
        snapGrid={[20, 20]}
        defaultEdgeOptions={{
          type: 'smoothstep',
          style: { stroke: '#475569', strokeWidth: 2 },
          animated: true
        }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#334155" />
        <Controls position="top-left" style={{ margin: 24 }} />
        <MiniMap position="bottom-left" style={{ margin: 24 }} />
        
        {/* Status indicator Panel */}
        <Panel position="top-center" className="mt-6">
           <div className={`
             px-5 py-2.5 rounded-2xl border backdrop-blur-md flex items-center gap-4 shadow-2xl transition-all duration-500
             ${isValid ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-red-500/10 border-red-500/20 text-red-400'}
           `}>
             <div className="flex items-center gap-2">
                {isValid ? (
                  <CheckCircle2 className="w-4 h-4 scale-110" />
                ) : (
                  <AlertCircle className="w-4 h-4 animate-pulse" />
                )}
                <span className="text-xs font-black uppercase tracking-widest leading-none">
                  {isValid ? 'Flow Healthy' : 'Invalid Logic'}
                </span>
             </div>
             
             {nodes.length > 0 && (
               <>
                 <div className="h-4 w-px bg-slate-800" />
                 <div className="flex items-center gap-5 text-[10px] font-bold text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <LayoutGrid className="w-3.5 h-3.5" />
                      {nodes.length} Nodes
                    </div>
                    <div>{edges.length} Connections</div>
                 </div>
               </>
             )}
           </div>
        </Panel>
      </ReactFlow>
    </div>
  );
};

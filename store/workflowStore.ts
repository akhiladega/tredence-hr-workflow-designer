
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {
  Connection,
  Edge,
  EdgeChange,
  Node,
  NodeChange,
  addEdge,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
} from 'reactflow';
import { WorkflowNodeType, NodeData, WorkflowSimulationLog } from '../types/workflow';

export interface WorkflowState {
  nodes: Node[];
  edges: Edge[];
  selectedNodeId: string | null;
  history: { nodes: Node[]; edges: Edge[] }[];
  historyIndex: number;
  simulationLogs: WorkflowSimulationLog[];
  isSimulating: boolean;
  
  // Actions
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  
  addNode: (type: WorkflowNodeType, position?: { x: number; y: number }) => void;
  updateNodeData: (nodeId: string, data: Partial<NodeData>) => void;
  deleteNode: (nodeId: string) => void;
  setSelectedNodeId: (id: string | null) => void;
  
  // Simulation
  setSimulationLogs: (logs: WorkflowSimulationLog[]) => void;
  setIsSimulating: (val: boolean) => void;
  
  // Undo/Redo
  undo: () => void;
  redo: () => void;
  saveHistory: () => void;
  
  // Import/Export
  importWorkflow: (data: { nodes: Node[]; edges: Edge[] }) => void;
  clearWorkflow: () => void;
}

const useWorkflowStore = create<WorkflowState>()(
  persist(
    (set, get) => ({
      nodes: [],
      edges: [],
      selectedNodeId: null,
      history: [],
      historyIndex: -1,
      simulationLogs: [],
      isSimulating: false,

      onNodesChange: (changes: NodeChange[]) => {
        const nextNodes = applyNodeChanges(changes, get().nodes);
        set({ nodes: nextNodes });
      },

      onEdgesChange: (changes: EdgeChange[]) => {
        const nextEdges = applyEdgeChanges(changes, get().edges);
        set({ edges: nextEdges });
      },

      onConnect: (connection: Connection) => {
        const nextEdges = addEdge({ 
          ...connection, 
          animated: true, 
          style: { stroke: '#475569', strokeWidth: 2 } 
        }, get().edges);
        set({ edges: nextEdges });
        get().saveHistory();
      },

      addNode: (type: WorkflowNodeType, position?: { x: number; y: number }) => {
        const id = `${type}-${Date.now()}`;
        const newNode: Node = {
          id,
          type,
          data: { 
            label: `${type.charAt(0).toUpperCase() + type.slice(1)} Node`,
            description: `Setup your ${type} sequence here.`,
            status: 'idle',
            metadata: []
          },
          position: position || { x: 100, y: 100 },
        };
        set({ nodes: [...get().nodes, newNode] });
        get().saveHistory();
      },

      updateNodeData: (nodeId: string, data: Partial<NodeData>) => {
        set({
          nodes: get().nodes.map((node) => {
            if (node.id === nodeId) {
              return { ...node, data: { ...node.data, ...data } };
            }
            return node;
          }),
        });
      },

      deleteNode: (nodeId: string) => {
        set({
          nodes: get().nodes.filter((n) => n.id !== nodeId),
          edges: get().edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
          selectedNodeId: get().selectedNodeId === nodeId ? null : get().selectedNodeId,
        });
        get().saveHistory();
      },

      setSelectedNodeId: (id) => set({ selectedNodeId: id }),

      setSimulationLogs: (logs) => set({ simulationLogs: logs }),
      setIsSimulating: (val) => set({ isSimulating: val }),

      saveHistory: () => {
        const { nodes, edges, history, historyIndex } = get();
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push({ nodes, edges });
        
        // Limit history to 50 steps
        if (newHistory.length > 50) newHistory.shift();
        
        set({
          history: newHistory,
          historyIndex: newHistory.length - 1,
        });
      },

      undo: () => {
        const { history, historyIndex } = get();
        if (historyIndex > 0) {
          const prevState = history[historyIndex - 1];
          set({
            nodes: prevState.nodes,
            edges: prevState.edges,
            historyIndex: historyIndex - 1,
          });
        }
      },

      redo: () => {
        const { history, historyIndex } = get();
        if (historyIndex < history.length - 1) {
          const nextState = history[historyIndex + 1];
          set({
            nodes: nextState.nodes,
            edges: nextState.edges,
            historyIndex: historyIndex + 1,
          });
        }
      },

      importWorkflow: (data) => {
        set({
          nodes: data.nodes,
          edges: data.edges,
          selectedNodeId: null,
          history: [{ nodes: data.nodes, edges: data.edges }],
          historyIndex: 0
        });
      },

      clearWorkflow: () => {
        set({
          nodes: [],
          edges: [],
          selectedNodeId: null,
          simulationLogs: [],
          history: [],
          historyIndex: -1
        });
      }
    }),
    {
      name: 'tredence-workflow-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ nodes: state.nodes, edges: state.edges }),
    }
  )
);

export default useWorkflowStore;

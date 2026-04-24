
import { Node, Edge } from 'reactflow';

export const workflowUtils = {
  /**
   * Detects cycles in a directed graph using DFS
   */
  hasCycle: (nodes: Node[], edges: Edge[]): boolean => {
    const adj = new Map<string, string[]>();
    edges.forEach(edge => {
      const neighbors = adj.get(edge.source) || [];
      neighbors.push(edge.target);
      adj.set(edge.source, neighbors);
    });

    const visited = new Set<string>();
    const recStack = new Set<string>();

    const isCyclic = (nodeId: string): boolean => {
      if (!visited.has(nodeId)) {
        visited.add(nodeId);
        recStack.add(nodeId);

        const neighbors = adj.get(nodeId) || [];
        for (const neighborId of neighbors) {
          if (!visited.has(neighborId) && isCyclic(neighborId)) {
            return true;
          } else if (recStack.has(neighborId)) {
            return true;
          }
        }
      }
      recStack.delete(nodeId);
      return false;
    };

    for (const node of nodes) {
      if (isCyclic(node.id)) return true;
    }
    return false;
  },

  /**
   * Validates the workflow against standard engineering rules
   */
  validate: (nodes: Node[], edges: Edge[]) => {
    const errors: string[] = [];
    
    const startNodes = nodes.filter(n => n.type === 'start');
    const endNodes = nodes.filter(n => n.type === 'end');

    if (startNodes.length === 0) errors.push('At least one Start Node is required.');
    if (startNodes.length > 1) errors.push('Multiple Start Nodes are not allowed.');
    if (endNodes.length === 0) errors.push('At least one End Node is required.');

    // Connectivity checks
    const connectedNodeIds = new Set<string>();
    edges.forEach(e => {
      connectedNodeIds.add(e.source);
      connectedNodeIds.add(e.target);
    });

    nodes.forEach(node => {
      if (!connectedNodeIds.has(node.id) && nodes.length > 1) {
        errors.push(`Node "${node.data.label}" is isolated.`);
      }
    });

    if (workflowUtils.hasCycle(nodes, edges)) {
      errors.push('Circular dependency detected!');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  },

  /**
   * Serializes the workflow to a JSON string for export
   */
  exportWorkflow: (nodes: Node[], edges: Edge[]) => {
    const data = { nodes, edges, version: '2.0', timestamp: new Date().toISOString() };
    return JSON.stringify(data, null, 2);
  }
};

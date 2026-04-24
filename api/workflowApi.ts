
import { AutomationAction, WorkflowExecutionResult, WorkflowSimulationLog } from '../types/workflow';
import { Node, Edge } from 'reactflow';

export const mockApi = {
  getAutomations: async (): Promise<AutomationAction[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      { id: 'send_email', label: 'Send Email Notification', params: ['to', 'subject', 'body'] },
      { id: 'generate_doc', label: 'Generate PDF Document', params: ['template', 'recipient_name'] },
      { id: 'db_upsert', label: 'Update Analytics Database', params: ['table', 'payload'] },
      { id: 'slack_msg', label: 'Post to Slack Channel', params: ['channel_id', 'message'] },
    ];
  },

  simulateWorkflow: async (nodes: Node[], edges: Edge[]): Promise<WorkflowExecutionResult> => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simple verification
    const hasStart = nodes.some(n => n.type === 'start');
    const hasEnd = nodes.some(n => n.type === 'end');
    
    if (!hasStart || !hasEnd) {
      return {
        success: false,
        logs: [],
        errors: [
          !hasStart ? 'Missing Start Node' : '',
          !hasEnd ? 'Missing End Node' : ''
        ].filter(Boolean)
      };
    }

    const logs: WorkflowSimulationLog[] = [];
    const timestamp = () => new Date().toLocaleTimeString();

    // Mock execution sequence
    nodes.forEach((node, index) => {
      let message = `Executed step: ${node.data.label}`;
      let type: 'info' | 'success' = 'info';

      if (node.type === 'start') {
        message = `Workflow initiated successfully.`;
        type = 'success';
      } else if (node.type === 'automation') {
        message = `API Call: Triggered ${node.data.actionId || 'generic action'}`;
      } else if (node.type === 'end') {
        message = `Workflow reached termination. ${node.data.endMessage || 'Process complete.'}`;
        type = 'success';
      }

      logs.push({
        timestamp: timestamp(),
        nodeId: node.id,
        nodeLabel: node.data.label,
        message,
        type
      });
    });

    return {
      success: true,
      logs,
      errors: []
    };
  }
};

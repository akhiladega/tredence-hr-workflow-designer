
export type WorkflowNodeType = 'start' | 'task' | 'approval' | 'automation' | 'end';

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface NodeMetadata {
  key: string;
  value: string;
}

export interface NodeData {
  label: string;
  description?: string;
  // Specific to Task Node
  assignee?: string;
  dueDate?: string;
  customFields?: Record<string, string>;
  // Specific to Approval Node
  approverRole?: string;
  autoApproveThreshold?: number;
  // Specific to Automation Node
  actionId?: string;
  parameters?: Record<string, string>;
  // Specific to End Node
  endMessage?: string;
  showSummary?: boolean;
  // Shared properties
  metadata?: NodeMetadata[];
  status?: 'idle' | 'running' | 'completed' | 'error';
  lastLog?: string;
}

export interface WorkflowSimulationLog {
  timestamp: string;
  nodeId: string;
  nodeLabel: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface WorkflowExecutionResult {
  success: boolean;
  logs: WorkflowSimulationLog[];
  errors: string[];
}

export interface ExecutionStep {
  tool: string;
  input: Record<string, unknown>;
}

export interface ExecutionPlan {
  id: string;
  steps: ExecutionStep[];
}

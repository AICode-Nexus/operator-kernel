export interface ExecutionResult {
  status: "completed" | "failed";
  planId: string;
  taskId: string;
  outputs: Array<{
    tool: string;
    value: unknown;
  }>;
}

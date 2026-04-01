import type { Task } from "./task.js";

export interface ToolContext {
  task: Task;
}

export interface Tool<TInput = Record<string, unknown>, TOutput = unknown> {
  name: string;
  run(input: TInput, context: ToolContext): Promise<TOutput> | TOutput;
}

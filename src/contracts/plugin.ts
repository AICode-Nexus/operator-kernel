import type { ExecutionResult } from "../core/result.js";
import type { Task } from "./task.js";

export interface Plugin {
  name: string;
  setup?(): void;
  beforeExecute?(task: Task): Promise<void> | void;
  afterExecute?(result: ExecutionResult): Promise<void> | void;
}

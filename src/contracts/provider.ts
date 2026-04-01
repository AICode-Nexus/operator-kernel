import type { ExecutionPlan } from "./execution-plan.js";
import type { Task } from "./task.js";

export interface Provider {
  name: string;
  plan(task: Task): Promise<ExecutionPlan>;
}

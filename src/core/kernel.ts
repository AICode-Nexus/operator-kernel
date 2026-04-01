import type { ExecutionPlan } from "../contracts/execution-plan.js";
import type { Plugin } from "../contracts/plugin.js";
import type { Provider } from "../contracts/provider.js";
import type { Task } from "../contracts/task.js";
import type { Tool } from "../contracts/tool.js";
import type { ExecutionResult } from "./result.js";

export interface KernelOptions {
  provider: Provider;
}

export class Kernel {
  private readonly provider: Provider;
  private readonly tools = new Map<string, Tool>();
  private readonly plugins: Plugin[] = [];

  constructor(options: KernelOptions) {
    this.provider = options.provider;
  }

  registerTool(tool: Tool): void {
    this.tools.set(tool.name, tool);
  }

  registerPlugin(plugin: Plugin): void {
    this.plugins.push(plugin);
    plugin.setup?.();
  }

  async run(task: Task): Promise<ExecutionResult> {
    for (const plugin of this.plugins) {
      await plugin.beforeExecute?.(task);
    }

    const plan = await this.provider.plan(task);
    const outputs: ExecutionResult["outputs"] = [];

    for (const step of this.getPlanSteps(plan)) {
      const tool = this.tools.get(step.tool);
      if (!tool) {
        throw new Error(`Unknown tool: ${step.tool}`);
      }

      const value = await tool.run(step.input, { task });
      outputs.push({ tool: step.tool, value });
    }

    const result: ExecutionResult = {
      status: "completed",
      planId: plan.id,
      taskId: task.id,
      outputs
    };

    for (const plugin of this.plugins) {
      await plugin.afterExecute?.(result);
    }

    return result;
  }

  private getPlanSteps(plan: ExecutionPlan): ExecutionPlan["steps"] {
    return plan.steps;
  }
}

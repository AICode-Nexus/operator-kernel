import { Kernel } from "./core/kernel.js";
import type { ExecutionResult } from "./core/result.js";
import type { ExecutionPlan, ExecutionStep } from "./contracts/execution-plan.js";
import type { Plugin } from "./contracts/plugin.js";
import type { Provider } from "./contracts/provider.js";
import type { Task } from "./contracts/task.js";
import type { Tool, ToolContext } from "./contracts/tool.js";
import { createMockProvider } from "./providers/mock-provider.js";
import { createEchoTool } from "./tools/echo-tool.js";

export {
  Kernel,
  createMockProvider,
  createEchoTool
};

export type {
  ExecutionPlan,
  ExecutionResult,
  ExecutionStep,
  Plugin,
  Provider,
  Task,
  Tool,
  ToolContext
};

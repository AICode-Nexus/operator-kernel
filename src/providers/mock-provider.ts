import type { Provider } from "../contracts/provider.js";
import type { Task } from "../contracts/task.js";

export function createMockProvider(): Provider {
  return {
    name: "mock-provider",
    async plan(task: Task) {
      return {
        id: `plan-${task.id}`,
        steps: [
          {
            tool: "echo",
            input: { task: task.input.goal }
          }
        ]
      };
    }
  };
}

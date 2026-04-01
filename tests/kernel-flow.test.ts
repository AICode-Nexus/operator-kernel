import test from "node:test";
import assert from "node:assert/strict";

import { Kernel } from "../src/index.js";

test("Kernel executes a provider-generated plan and returns a final result", async () => {
  const kernel = new Kernel({
    provider: {
      name: "mock-provider",
      plan: async (task) => ({
        id: "plan-1",
        steps: [{ tool: "echo", input: { task: task.input.goal } }]
      })
    }
  });

  kernel.registerTool({
    name: "echo",
    run: async ({ task }) => ({ echoed: task })
  });

  const result = await kernel.run({
    id: "task-1",
    input: { goal: "design an agent" }
  });

  assert.equal(result.status, "completed");
  assert.deepEqual(result.outputs, [{ tool: "echo", value: { echoed: "design an agent" } }]);
});

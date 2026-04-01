import test from "node:test";
import assert from "node:assert/strict";

import { Kernel } from "../src/index.js";

test("plugins can register behavior around execution", async () => {
  const events: string[] = [];
  const kernel = new Kernel({
    provider: {
      name: "mock-provider",
      plan: async () => ({
        id: "plan-2",
        steps: [{ tool: "echo", input: { task: "plugin flow" } }]
      })
    }
  });

  kernel.registerTool({
    name: "echo",
    run: async ({ task }) => ({ echoed: task })
  });

  kernel.registerPlugin({
    name: "observer",
    setup() {
      events.push("setup");
    },
    beforeExecute(task) {
      events.push(`before:${task.id}`);
    },
    afterExecute(result) {
      events.push(`after:${result.status}`);
    }
  });

  await kernel.run({
    id: "task-plugin",
    input: { goal: "plugin flow" }
  });

  assert.deepEqual(events, ["setup", "before:task-plugin", "after:completed"]);
});

import test from "node:test";
import assert from "node:assert/strict";

import { Kernel } from "../src/index.js";

test("Kernel schedules tools in provider-defined order", async () => {
  const trace: string[] = [];
  const kernel = new Kernel({
    provider: {
      name: "mock-provider",
      plan: async () => ({
        id: "plan-3",
        steps: [
          { tool: "first", input: { value: 1 } },
          { tool: "second", input: { value: 2 } }
        ]
      })
    }
  });

  kernel.registerTool({
    name: "first",
    run: async ({ value }) => {
      trace.push(`first:${value}`);
      return value;
    }
  });

  kernel.registerTool({
    name: "second",
    run: async ({ value }) => {
      trace.push(`second:${value}`);
      return value;
    }
  });

  const result = await kernel.run({
    id: "task-order",
    input: { goal: "preserve order" }
  });

  assert.equal(result.status, "completed");
  assert.deepEqual(trace, ["first:1", "second:2"]);
});

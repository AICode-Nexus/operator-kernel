import test from "node:test";
import assert from "node:assert/strict";

import { runCli } from "../src/cli.js";

test("reference CLI shell delegates to the kernel", async () => {
  const output = await runCli(["run", "draft a migration plan"]);
  assert.match(output, /draft a migration plan/);
});

#!/usr/bin/env node

import { randomUUID } from "node:crypto";

import { Kernel, createEchoTool, createMockProvider } from "./index.js";

export async function runCli(argv: string[]): Promise<string> {
  const [command = "run", ...rest] = argv;
  if (command !== "run") {
    return `Unknown command: ${command}`;
  }

  const goal = rest.join(" ").trim();
  if (!goal) {
    return "Missing goal. Usage: run <goal>";
  }

  const kernel = new Kernel({
    provider: createMockProvider()
  });
  kernel.registerTool(createEchoTool());

  const result = await kernel.run({
    id: randomUUID(),
    input: { goal }
  });

  return JSON.stringify(
    {
      goal,
      result
    },
    null,
    2
  );
}

async function main(): Promise<void> {
  const output = await runCli(process.argv.slice(2));
  process.stdout.write(`${output}\n`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  void main();
}

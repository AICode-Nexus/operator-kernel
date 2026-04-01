import type { Tool } from "../contracts/tool.js";

export function createEchoTool(): Tool<{ task?: string }, { echoed: string }> {
  return {
    name: "echo",
    async run(input) {
      return {
        echoed: input.task ?? ""
      };
    }
  };
}

import type { Plugin } from "@opencode-ai/plugin";

export const InfraProtection: Plugin = async () => {
  return {
    "tool.execute.before": async (input, output) => {
      if (
        input.tool === "edit" &&
        output.args.filePath?.includes("docker-compose.prod.yml")
      ) {
        throw new Error("No está permitido editar la config de producción");
      }
    },
  };
};

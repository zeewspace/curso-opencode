import type { Plugin } from "@opencode-ai/plugin";

export const LoggerPlugin: Plugin = async ({
  project,
  client,
  $,
  directory,
}) => {
  return {
    event: async ({ event }) => {
      if (event.type === "file.edited") {
        // console.log(`Archivo editado: ${event.properties.file}`);
      }
    },
  };
};

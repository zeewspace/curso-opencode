import { tool } from "@opencode-ai/plugin";
import { readFileSync, writeFileSync } from "fs";

export default tool({
  description: "Marca una fase del spec como completada, cambiando [ ] por [x]",
  args: {
    archivoSpec: tool.schema
      .string()
      .describe("Ruta al archivo de spec, ej. specs/notificaciones-email.md"),
    numeroFase: tool.schema
      .number()
      .describe("Número de la fase a marcar, 1, 2 o 3"),
  },
  async execute(args) {
    const contenido = readFileSync(args.archivoSpec, "utf-8");
    const patron = new RegExp(`- \\[ \\] Fase ${args.numeroFase}`);
    const actualizado = contenido.replace(
      patron,
      `- [x] Fase ${args.numeroFase}`,
    );
    writeFileSync(args.archivoSpec, actualizado);
    return `Fase ${args.numeroFase} marcada como completada en ${args.archivoSpec}`;
  },
});

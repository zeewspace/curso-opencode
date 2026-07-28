import { tool } from "@opencode-ai/plugin";

export default tool({
  description:
    "Revisa el estado de lint y dependencias del proyecto, regresa un resumen limpio",
  args: {},
  async execute(args, context) {
    const lint = await Bun.$`npm run lint --silent`
      .text()
      .catch(() => "Lint falló o no está configurado");
    const outdated = await Bun.$`npm outdated --json`.text().catch(() => "{}");
    return `Lint: ${lint.slice(0, 200)}\nDependencias desactualizadas: ${outdated.slice(0, 200)}`;
  },
});

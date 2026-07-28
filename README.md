# opencode — Configuración profesional de agente IA

> Creado en el curso gratuito de **Zeew Space** →
> [zeew.space/cursos/opencode](https://zeew.space/cursos/opencode)

Esta configuración transforma a OpenCode en un asistente de desarrollo
autónomo con agentes especializados, plugins de seguridad y skills de
calidad de código.

## Arquitectura

### Agentes

| Agente | Rol |
|---|---|
| **orquestador** | Planifica features, genera specs y coordina las fases |
| **testing** | Escribe tests ANTES de que exista el código (TDD) |
| **codigo** | Implementa justo lo que los tests piden |
| **auditoria** | Verifica que el código pase los tests — solo lectura |

Flujo: `orquestador` → `testing` → `codigo` → `auditoria`

### Plugins

- **logger** — Escucha eventos del editor (file.edited)
- **infra-protection** — Bloquea ediciones a `docker-compose.prod.yml`

### Skills

- **api-breaking-changes** — Detecta cambios que rompen contratos REST
- **commit-message-quality** — Evalúa mensajes de commit explicativos

### MCP

- **context7** — Documentación siempre actualizada de librerías/frameworks
- **db-status** — Servidor MCP local para estado de base de datos

### Permisos

- `git *` → permitido automáticamente
- `rm *` → denegado siempre
- Todo lo demás → preguntar antes de ejecutar

## Stack

- `@opencode-ai/plugin` — Sistema de plugins oficial de OpenCode
- **Context7 MCP** — Documentación on-demand vía API
- **Node.js** — Servidores MCP locales
- **TypeScript** — Plugins tipados

---

Curso 100 % gratuito en **[zeew.space/cursos/opencode](https://zeew.space/cursos/opencode)** —
Un espacio para aprender.
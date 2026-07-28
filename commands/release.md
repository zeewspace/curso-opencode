---
description: Revisa cambios pendientes, agrupa en commits atómicos,
  genera un changelog técnico y una nota lista para publicar,
  y sugiere la siguiente versión según semver
agent: build
subtask: true
---

Cambios actuales en el proyecto:

!`git status --porcelain`

!`git diff`

Últimos 10 commits, para que sigas el mismo estilo y tono:

!`git log --oneline -10`

Con base en estos cambios, sigue este proceso EXACTO:

## 1. Agrupar en commits atómicos

Analiza el diff y agrupa los cambios por INTENCIÓN, no por archivo.
Un commit atómico cumple una sola cosa: si tuvieras que revertirlo,
revertir eso y nada más no debería romper otra cosa que no esté
relacionada.

Reglas:

- Si un archivo tiene cambios de dos tipos distintos (ej. un fix y
  un refactor), sepáralos con `git add -p`, no lo metas todo junto.
- Nunca mezcles cambios de código con cambios de formateo/lint en
  el mismo commit.
- Si hay archivos generados o de configuración local (.env, dist/,
  node_modules/), NO los incluyas -- repórtalo como advertencia en
  vez de commitearlos.
- Usa Conventional Commits: `feat:`, `fix:`, `refactor:`, `docs:`,
  `test:`, `chore:`. El tipo debe coincidir con lo que el diff
  realmente hace, no lo que "suena mejor".
- El mensaje va en presente, imperativo, sin punto final:
  "agrega validación de email", no "agregando validación" ni
  "se agregó validación de email."
- Si un cambio no tiene forma clara de describirse en una línea,
  es señal de que el commit está mal agrupado -- vuelve a dividirlo.

Ejecuta cada commit por separado, en el orden en que tendría más
sentido para alguien revisando el historial después.

## 2. Generar el changelog técnico

Crea o actualiza CHANGELOG.md siguiendo el formato Keep a Changelog:

```
## [Unreleased]
### Added
- ...
### Fixed
- ...
### Changed
- ...
```

Reglas:

- Cada línea describe el IMPACTO para quien lee el changelog, no la
  implementación interna. "Corrige error 500 al registrar usuarios
  sin apellido" -- no "arregla validación en auth.controller.ts".
- Si un cambio no es visible para quien usa el proyecto (refactors
  internos, cambios de tests), NO va en el changelog público -- va
  solo en los commits.
- Ordena por importancia para el usuario, no por orden cronológico.

## 3. Nota para publicar (Discord / redes)

Escribe un párrafo corto, en español, tono cercano y directo, SIN
jerga técnica, listo para copiar y pegar como anuncio. Debe:

- Empezar con qué cambió, no con "hola a todos" ni relleno.
- Explicar el beneficio real para quien usa el proyecto, no la
  lista de archivos tocados.
- Máximo 4 líneas. Si no cabe en 4 líneas, es señal de que el
  release intenta anunciar demasiadas cosas a la vez -- resume a
  lo más importante y menciona "y más mejoras internas" para el resto.
- Nunca inventes features que no estén en el diff real.

## 4. Versión siguiente (semver)

Decide MAJOR.MINOR.PATCH comparando con la versión actual en
package.json (o el archivo de versión que use el proyecto):

- MAJOR: rompe compatibilidad con lo que ya existía.
- MINOR: agrega funcionalidad nueva sin romper nada.
- PATCH: solo corrige bugs, sin funcionalidad nueva.

Si hay al menos un commit `feat:`, mínimo sube MINOR. Si hay un
`fix:` que rompe compatibilidad hacia atrás, sube MAJOR aunque sea
"solo un fix". Actualiza el archivo de versión y dilo explícito:
qué número era, cuál es el nuevo, y por qué ese salto.

## Al terminar

Resume en un solo bloque: cuántos commits se hicieron y de qué tipo,
la versión nueva, y muestra la nota lista para copiar tal cual, sin
explicación alrededor -- para que sea un copy-paste directo.

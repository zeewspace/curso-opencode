---
name: commit-message-quality
description: Evalúa si un mensaje de commit explica el motivo del
  cambio, no solo qué archivo se tocó. Úsalo antes de hacer push.
---

## El problema real

"fix: arreglé el bug" no dice nada. "fix: valida email antes de
guardar porque llegaban duplicados desde el formulario de registro"
sí dice algo -- el problema, la causa, y dónde se originaba.

## Qué reviso en un mensaje de commit

1. ¿Explica POR QUÉ se hizo el cambio, no solo qué archivo cambió?
2. ¿Si alguien lee esto en seis meses, entiende el contexto sin
   tener que abrir el diff?
3. ¿Evita palabras vacías como "arreglos", "cambios varios", "fix"
   sin más contexto?
4. ¿El tipo (feat, fix, refactor, chore) coincide con lo que
   realmente hace el cambio?

## Qué hago si el mensaje es pobre

Propongo una versión reescrita, basándome en el diff real -- no
invento el motivo, lo infiero del código y pregunto si es correcto.

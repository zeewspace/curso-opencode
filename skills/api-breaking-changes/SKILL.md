---
name: api-breaking-changes
description: Detecta si un cambio a un endpoint existente rompe el
  contrato con quien ya lo consume. Úsalo antes de modificar
  cualquier endpoint que ya esté en producción.
---

## Qué cuenta como cambio que rompe el contrato

1. Renombrar un campo de la respuesta -- quien parseaba "total"
   ahora recibe undefined si lo renombraste a "amount".
2. Cambiar el tipo de un campo -- de string a number, de un objeto
   a un array. El código consumidor puede tronar al deserializar.
3. Quitar un campo que antes existía, aunque parezca no usarse.
4. Agregar un campo requerido en el body de la petición -- clientes
   viejos que no lo mandan ahora fallan con 400.
5. Cambiar el código de estado de una respuesta -- de 200 a 201,
   de 404 a 204 -- clientes que verifican el código exacto se rompen.
6. Cambiar el formato de una fecha o de un enum sin avisar.

## Qué NO cuenta como breaking change

- Agregar un campo NUEVO y opcional a la respuesta.
- Agregar un endpoint nuevo.
- Agregar un parámetro de query opcional con default.

## Cómo reporto

Si detecto un cambio de la lista de arriba, explico exactamente qué
se rompe y para quién -- y propongo la alternativa no destructiva:
casi siempre es agregar el campo nuevo y mantener el viejo con un
aviso de "deprecated", en vez de romper de una vez.

---
title: Presupuesto de caja
sidebar_position: 6
---

# Presupuesto de caja

La pestaña **Presupuesto** sirve para controlar el **efectivo disponible en la caja**. Se encuentra dentro del módulo **Ventas**, así que también requiere PIN cuando el bloqueo está activo.

No es una cuenta bancaria ni un estado de resultados: es el registro del dinero en efectivo que entra y sale del negocio.

## Indicadores de la caja

En la parte superior verás cuatro tarjetas:

| Indicador          | Qué significa                                         |
| ------------------ | ----------------------------------------------------- |
| **Saldo actual**   | Dinero disponible en la caja: entradas menos salidas. |
| **Total entradas** | Suma de todo el dinero que ha entrado.                |
| **Total salidas**  | Suma de todo el dinero que ha salido.                 |
| **Movimientos**    | Cantidad de entradas y salidas registradas.           |

## Historial de la caja

La tabla **Historial de la caja** muestra cada movimiento:

- **Movimiento:** indica si es una **Entrada** o una **Salida**, con la fecha y la hora.
- **Descripción:** motivo del movimiento. Si dejas la descripción vacía, la aplicación escribe automáticamente **“Entrada manual de presupuesto”** o **“Salida manual de presupuesto”**.
- **Importe:** cantidad del movimiento. Las entradas aparecen con **+** y las salidas con **−**.

Los movimientos se muestran del más reciente al más antiguo y se pueden recorrer con la paginación.

## Agregar presupuesto a la caja

Usa esta opción cuando entra efectivo que no proviene de una venta, por ejemplo un aporte del dueño o un fondo inicial.

1. Pulsa **Agregar presupuesto**.
2. En el diálogo **Agregar presupuesto a la caja**, escribe el **Importe**. Debe ser mayor que 0.
3. Escribe una **Descripción** si quieres identificarlo. Es opcional y admite hasta 120 caracteres.
4. Pulsa **Agregar**.

El saldo actual aumenta de inmediato.

## Retirar presupuesto de la caja

Usa esta opción para registrar dinero que sale de la caja: compras de suministros, retiros del dueño, pagos en efectivo, etc.

1. Pulsa **Retirar**.
2. En el diálogo **Retirar presupuesto de la caja** verás el **saldo disponible**.
3. Escribe el **Importe**.
4. Añade una **Descripción** para saber a qué se destinó el dinero.
5. Pulsa **Retirar**.

Si el importe supera el saldo disponible, aparecerá el mensaje **“No hay suficiente presupuesto en la caja”** y el movimiento no se guardará.

## Movimientos automáticos

Cuando se cobra una venta **en efectivo** en el POS, la aplicación crea automáticamente una **Entrada** con la descripción **“Punto de venta”**.

Las ventas por **transferencia** no generan movimientos en la caja.

:::important
Si eliminas una venta en efectivo desde la pestaña **Órdenes**, la entrada automática de la caja **no se elimina**. Para mantener el saldo correcto, registra una **Salida** por el mismo importe y describe el ajuste.
:::

## Corregir un movimiento

Los movimientos de caja **no se pueden editar ni eliminar** desde la aplicación. Si registraste un importe equivocado:

1. Identifica el error en el historial.
2. Registra un movimiento contrario por la diferencia:
   - Si faltó dinero, usa **Agregar presupuesto**.
   - Si sobró dinero, usa **Retirar**.
3. Escribe una descripción clara, por ejemplo: **“Corrección de entrada duplicada”**.

Así el historial conserva la trazabilidad de lo que ocurrió.

## Buenas prácticas

- Registra cada entrada y salida el mismo día.
- Usa descripciones claras y concretas.
- Cuenta el efectivo real al cerrar el día y compáralo con el **Saldo actual**.
- No uses la caja para registrar ventas por transferencia; esas ventas ya aparecen en **Órdenes** y no forman parte del efectivo.
- Si el saldo no coincide con el dinero físico, revisa los movimientos del día antes de hacer un ajuste.

:::warning
El presupuesto no se actualiza solo con el dinero que entra por transferencia. Si quieres controlar también esas cuentas, lleva un registro separado o registra manualmente el movimiento cuando el dinero esté disponible en efectivo.
:::

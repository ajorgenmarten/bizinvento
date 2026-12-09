---
title: Ventas
sidebar_position: 5
---

# Ventas

El módulo **Ventas** muestra el resultado del negocio y el detalle de cada cobro realizado desde el POS. También incluye la pestaña **Presupuesto** para controlar el efectivo de la caja.

Si el bloqueo por PIN está activo, al entrar se solicitará el PIN.

## Resumen superior

En la parte superior aparecen cuatro indicadores calculados con **todas las ventas registradas**:

| Indicador             | Qué significa                         |
| --------------------- | ------------------------------------- |
| **Ingresos totales**  | Suma del importe de todas las ventas. |
| **Órdenes**           | Cantidad de ventas realizadas.        |
| **Unidades vendidas** | Total de artículos vendidos.          |
| **Ticket promedio**   | Importe promedio por venta.           |

## Pestañas de Ventas

El módulo tiene tres pestañas:

- **Órdenes:** historial de ventas y detalle de cada una.
- **Resumen:** distribución de los ingresos por forma de pago.
- **Presupuesto:** control del efectivo de la caja. Se explica en su propia página.

## Órdenes

La pestaña **Órdenes** se divide en dos paneles:

### Listado de órdenes

Cada orden muestra:

- Un número corto con el formato **#XXXXXXXX**.
- La forma de pago: **Efectivo** o **Transferencia**.
- La fecha y la hora.
- El importe total.

Para buscar una orden, escribe su número en **Buscar por número de orden**. Puedes escribir solo los primeros caracteres.

Al pulsar una orden, el panel derecho muestra su detalle.

### Detalle de la orden

El detalle incluye:

- La fecha, la hora y la forma de pago.
- El total de la orden.
- Una tabla con los productos vendidos, la cantidad, el importe y el precio unitario.
- El total al pie de la tabla.

### Eliminar una venta completa

1. Selecciona la orden en la lista.
2. Pulsa **Eliminar orden**.
3. Lee el mensaje de confirmación.
4. Pulsa **Eliminar** para confirmar.

Al eliminar una orden:

- Las cantidades de todos sus productos **vuelven al inventario**.
- Se restaura la información de importación de esos productos.
- La venta desaparece del historial y de las estadísticas.
- La operación **no se puede deshacer**.

### Eliminar un producto de una venta

1. Selecciona la orden.
2. En la tabla de movimientos, pulsa el icono del basurero del producto que quieres quitar.
3. Confirma la eliminación.

Al eliminar un movimiento:

- La cantidad de ese producto vuelve al inventario.
- Se restaura su información de importación.
- El total de la orden se recalcula.
- La operación **no se puede deshacer**.

:::warning
Eliminar una venta en efectivo **no elimina la entrada que se creó automáticamente en la caja**. El saldo del presupuesto seguirá incluyendo ese dinero. Para corregirlo, registra una **salida** por el mismo importe en la pestaña **Presupuesto** y explica el motivo en la descripción.
:::

:::note
Solo se pueden eliminar órdenes de venta creadas desde el POS. Las órdenes internas de importación o de cuenta de la casa no aparecen en este listado.
:::

## Resumen

La pestaña **Resumen** presenta los indicadores del negocio:

### Métodos de pago

Dos barras muestran cuánto dinero entró por cada forma de cobro:

- **Efectivo**
- **Transferencia**

Cada barra indica el importe y el porcentaje sobre los ingresos totales.

### Ticket promedio

Muestra el importe promedio de cada orden de venta.

### Artículos por orden

Muestra el promedio de unidades vendidas en cada orden.

:::tip
El resumen se calcula sobre todo el historial, no sobre un día o un mes concreto. Si necesitas analizar un periodo específico, revisa las fechas en el listado de órdenes.
:::

## Relación con la caja

Las ventas y el presupuesto son dos controles distintos:

- **Ventas** registra lo que se cobró, sin importar la forma de pago.
- **Presupuesto** registra el efectivo disponible en la caja.

Solo las ventas **en efectivo** generan una entrada automática en la caja. Las transferencias no lo hacen.

## Buenas prácticas

- Revisa el listado de órdenes al cerrar el día.
- Antes de eliminar una venta, confirma que realmente fue un error.
- Si eliminas una venta en efectivo, ajusta también el presupuesto para que la caja coincida con el dinero real.
- No uses la eliminación de ventas para corregir precios: primero verifica el precio del producto en **Almacén**.

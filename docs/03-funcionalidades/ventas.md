---
title: Ventas
sidebar_position: 6
---

# Ventas

Ruta: `/sales`

El módulo de Ventas muestra indicadores, el historial de órdenes de venta y el presupuesto de caja.

## Indicadores

Se calculan en `sales:stats` sobre órdenes `export`:

| Indicador                  | Cálculo                                             |
| -------------------------- | --------------------------------------------------- |
| Ingresos totales           | `SUM(totalPrice)`.                                  |
| Órdenes                    | `COUNT(*)`.                                         |
| Unidades vendidas          | `SUM(Movement.quantity)`.                           |
| Ticket promedio            | `totalRevenue / totalOrders` (0 si no hay órdenes). |
| Ingresos en efectivo       | `SUM(totalPrice)` con `paymentType = 'cash'`.       |
| Ingresos por transferencia | `SUM(totalPrice)` con `paymentType = 'card'`.       |

## Pestañas

### Órdenes

- Lista paginada de órdenes `export`, 20 por página.
- Búsqueda por número de orden (fragmento del UUID).
- Al seleccionar una orden se cargan sus movimientos.
- Cada orden muestra número corto (`#XXXXXXXX`), método de pago, fecha y total.
- El detalle muestra producto, cantidad, importe y precio unitario.
- El total de la orden se muestra con dos decimales.

Acciones:

- **Eliminar orden** (solo órdenes `export`).
- **Eliminar movimiento** (solo de órdenes `export`).

### Resumen

- Distribución de ingresos por método de pago (efectivo y transferencia) con porcentajes.
- Total de ingresos.
- Ticket promedio.
- Artículos por orden (unidades totales / órdenes).

### Presupuesto

Ver [Presupuesto de caja](./presupuesto.md).

## Eliminación de una orden

`sales:delete-order`:

1. Verifica que la orden exista y sea de tipo `export`.
2. Obtiene sus movimientos.
3. Agrupa las cantidades por producto.
4. Por cada producto:
   - Devuelve la cantidad a `Product.quantity`.
   - Restaura la información de importación sumando la cantidad al **lote más antiguo**.
   - Si no existe ningún lote, crea uno nuevo con el último costo de importación conocido (o 0 si no hay).
5. En una transacción:
   - Actualiza productos y lotes.
   - Inserta lotes nuevos si corresponde.
   - Elimina los movimientos.
   - Elimina la orden.

La operación no se puede deshacer.

## Eliminación de un movimiento

`sales:delete-movement`:

1. Verifica que el movimiento exista y pertenezca a la orden indicada.
2. Verifica que la orden sea `export`.
3. Restaura stock e información de importación igual que en la eliminación de orden.
4. Resta al total de la orden `currentPrice × quantity`.
5. En una transacción:
   - Actualiza productos y lotes.
   - Elimina el movimiento.
   - Actualiza `Order.totalPrice`.

Si el movimiento era el único de la orden, la orden queda con total 0 pero **no se elimina automáticamente**.

## Restauración de stock

La restauración es pragmática:

- No se reconstruye el lote original de cada movimiento (la tabla `Movement` no guarda el lote de origen).
- La cantidad se devuelve al lote más antiguo, que es el primero que se descuenta en una venta (FIFO).
- Si no hay lotes, se crea uno nuevo con el último costo de importación.

## Notas

- Las ventas en efectivo generan movimientos de caja; al eliminar una venta **no se revierte** el movimiento de caja.
- Solo se pueden eliminar órdenes y movimientos de venta (`export`).
- Los datos inconsistentes previos de stock/lotes pueden hacer que la restauración no sea exacta.

---
title: Presupuesto de caja
sidebar_position: 7
---

# Presupuesto de caja

El presupuesto se gestiona desde la pestaña **Presupuesto** del módulo de Ventas. Los datos viven en la tabla `BudgetMovement`.

## Indicadores

`budget:stats` devuelve:

| Indicador        | Cálculo                      |
| ---------------- | ---------------------------- |
| `balance`        | `totalIn - totalOut`.        |
| `totalIn`        | `SUM(amount)` de tipo `in`.  |
| `totalOut`       | `SUM(amount)` de tipo `out`. |
| `totalMovements` | `COUNT(*)`.                  |

## Historial

- Lista paginada, 20 movimientos por página (la página empieza en 0).
- Ordenado por `createdAt` descendente y, en empate, por `rowid` descendente.
- Muestra tipo (Entrada/Salida), fecha, descripción e importe.
- Las entradas se muestran en verde con `+`; las salidas en rojo con `−`.

## Agregar presupuesto

- Botón **Agregar presupuesto** → tipo `in`.
- Importe mayor que 0.
- Descripción opcional (máximo 120 caracteres).
- Si no se indica descripción, se usa “Entrada manual de presupuesto”.

## Retirar presupuesto

- Botón **Retirar** → tipo `out`.
- Importe mayor que 0.
- No puede superar el saldo actual; el main valida con `balance + Number.EPSILON`.
- Si no se indica descripción, se usa “Salida manual de presupuesto”.
- Error: “No hay suficiente presupuesto en la caja”.

## Entradas automáticas

Las ventas del POS pagadas en **efectivo** registran automáticamente una entrada:

```text
tipo: in
importe: total de la orden
descripción: "Punto de venta"
```

Las ventas por transferencia no afectan la caja.

## Limitaciones

- No existe endpoint para eliminar ni editar movimientos de caja.
- Al eliminar una venta no se revierte el movimiento de caja asociado.
- El redondeo se apoya en el tipo `REAL` de SQLite; la validación de retiro usa `Number.EPSILON`.

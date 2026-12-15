---
title: API IPC
sidebar_position: 4
---

# API IPC

Todos los canales se llaman desde el renderer con:

```ts
await window.electron.ipcRenderer.invoke('prefijo:canal', payload)
```

Los canales `send` no esperan respuesta:

```ts
window.electron.ipcRenderer.send('prefijo:canal', payload)
```

## Aplicación

| Canal  | Tipo | Payload | Respuesta | Descripción                 |
| ------ | ---- | ------- | --------- | --------------------------- |
| `ping` | send | —       | —         | Responde `pong` en consola. |

## Licencia (`secure`)

| Canal                       | Tipo   | Payload                          | Respuesta               | Descripción                                |
| --------------------------- | ------ | -------------------------------- | ----------------------- | ------------------------------------------ |
| `secure:ping`               | invoke | —                                | `'active' \| 'expired'` | Actualiza `lastPing` y devuelve el estado. |
| `secure:status`             | invoke | —                                | `'active' \| 'expired'` | Delegado de `ping`.                        |
| `secure:active`             | invoke | `{ key: string }` (6 caracteres) | `boolean`               | Activa la licencia si la clave coincide.   |
| `secure:get-qr-payload`     | invoke | —                                | `string`                | Devuelve el payload cifrado para el QR.    |
| `secure:getKey`             | invoke | —                                | `string`                | Devuelve la clave descifrada.              |
| `secure:expiration-warning` | invoke | —                                | `boolean`               | Indica si la licencia vence en ≤ 5 días.   |
| `secure:app-exit`           | send   | —                                | —                       | Cierra la aplicación.                      |

## Almacén (`warehouse`)

| Canal                       | Tipo   | Payload                                 | Respuesta                                                |
| --------------------------- | ------ | --------------------------------------- | -------------------------------------------------------- |
| `warehouse:add-product`     | invoke | `{ name, quantity, price, importCost }` | `IProduct`                                               |
| `warehouse:filter-products` | invoke | `{ search?, page? }`                    | `{ totalItems, totalPages, page, result }`               |
| `warehouse:edit-product`    | invoke | `{ id, name, price }`                   | `void`                                                   |
| `warehouse:get-stats`       | invoke | —                                       | `{ products, itemsInStock, totalSales, inventoryCosts }` |
| `warehouse:add-more`        | invoke | `{ id, quantity, price, importCost }`   | `void`                                                   |
| `warehouse:delete-product`  | invoke | `{ id }`                                | `void`                                                   |
| `warehouse:house-account`   | invoke | `{ id, quantity }`                      | `void`                                                   |

Notas:

- `page` en `filter-products` empieza en **1** y el tamaño de página es 20.
- `quantity` debe ser entero ≥ 1.
- `price` e `importCost` se manejan con dos decimales.

## Punto de venta (`pos`)

| Canal      | Tipo   | Payload                                                     | Respuesta |
| ---------- | ------ | ----------------------------------------------------------- | --------- |
| `pos:sale` | invoke | `{ items: [{ id, count }], paymentType: 'cash' \| 'card' }` | `boolean` |

Notas:

- `items` debe tener al menos un elemento.
- `count` es entero ≥ 1.
- Los productos deben existir y tener stock.

## Ajustes (`settings`)

| Canal                   | Tipo   | Payload                        | Respuesta                      |
| ----------------------- | ------ | ------------------------------ | ------------------------------ |
| `settings:get-settings` | invoke | —                              | `{ revenue, theme, isLocked }` |
| `settings:set-settings` | invoke | `{ revenue, theme, lockPin? }` | `void`                         |
| `settings:check-pin`    | invoke | `{ pin }` (6 dígitos)          | `boolean`                      |

Notas:

- `theme` ∈ `dark`, `light`, `device`.
- `lockPin`:
  - `string` de 6 dígitos → establece/actualiza el PIN.
  - `null` → elimina el PIN.
  - omitido → no cambia el PIN.

## Ventas (`sales`)

| Canal                          | Tipo   | Payload                   | Respuesta                                                                            |
| ------------------------------ | ------ | ------------------------- | ------------------------------------------------------------------------------------ |
| `sales:orders`                 | invoke | `{ page?, search? }`      | `{ results, totalItems }`                                                            |
| `sales:get-movements-of-order` | invoke | `{ orderId }`             | `MovementWithProduct[]`                                                              |
| `sales:delete-order`           | invoke | `{ orderId }`             | `void`                                                                               |
| `sales:delete-movement`        | invoke | `{ orderId, movementId }` | `void`                                                                               |
| `sales:stats`                  | invoke | —                         | `{ totalRevenue, totalOrders, totalUnits, averageTicket, cashRevenue, cardRevenue }` |

Notas:

- `page` en `sales:orders` empieza en **0** y el tamaño de página es 20.
- Solo se pueden eliminar órdenes/movimientos de tipo `export`.

## Informes (`reports`)

| Canal         | Tipo   | Payload                          | Respuesta    |
| ------------- | ------ | -------------------------------- | ------------ |
| `reports:get` | invoke | `{ report, from?, to? }`         | `ReportData` |

Notas:

- `report` ∈ `daily-sales`, `product-sales`, `period-sales`, `inventory-valuation`, `inventory-movements`.
- `from` y `to` son fechas ISO (`YYYY-MM-DD`) opcionales; filtran `Order.createdAt`.

## Presupuesto (`budget`)

| Canal              | Tipo   | Payload                                         | Respuesta                                        |
| ------------------ | ------ | ----------------------------------------------- | ------------------------------------------------ |
| `budget:movements` | invoke | `{ page? }`                                     | `{ results, totalItems }`                        |
| `budget:stats`     | invoke | —                                               | `{ balance, totalIn, totalOut, totalMovements }` |
| `budget:add`       | invoke | `{ type: 'in' \| 'out', amount, description? }` | `void`                                           |

Notas:

- `page` en `budget:movements` empieza en **0** y el tamaño de página es 20.
- `description` tiene un máximo de 120 caracteres.
- Una salida (`out`) no puede superar el saldo actual.

## Convenciones de error

Los DTOs inválidos producen `DataValidationError`, transformado por `DtoFilter` en:

```json
{ "message": "Mensaje del primer error de validación" }
```

Los errores de negocio se propagan con su mensaje en español.

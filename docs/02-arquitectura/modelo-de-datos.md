---
title: Modelo de datos
sidebar_position: 5
---

# Modelo de datos

La persistencia se basa en SQLite (`better-sqlite3`). Las tablas se crean con `CREATE TABLE IF NOT EXISTS`, por lo que no existe un sistema de migraciones versionadas.

## Entidades

### Product

Representa un producto del inventario.

| Campo       | Tipo        | Descripción                        |
| ----------- | ----------- | ---------------------------------- |
| `id`        | TEXT PK     | UUID.                              |
| `name`      | TEXT        | Nombre visible.                    |
| `slug`      | TEXT UNIQUE | Nombre normalizado para búsquedas. |
| `quantity`  | REAL        | Existencias actuales.              |
| `price`     | REAL        | Precio de venta.                   |
| `createdAt` | TEXT        | ISO 8601.                          |
| `updatedAt` | TEXT        | ISO 8601.                          |

### ImportInformation

Lotes de importación usados para calcular el costo del inventario y consumir stock por FIFO.

| Campo       | Tipo    | Descripción                           |
| ----------- | ------- | ------------------------------------- |
| `id`        | TEXT PK | UUID.                                 |
| `productId` | TEXT    | Producto asociado (sin FK declarada). |
| `cost`      | REAL    | Costo unitario del lote.              |
| `quantity`  | REAL    | Cantidad restante del lote.           |
| `createdAt` | TEXT    | ISO 8601.                             |

### Order

Cabecera de una operación.

| Campo         | Tipo    | Descripción                           |
| ------------- | ------- | ------------------------------------- |
| `id`          | TEXT PK | UUID.                                 |
| `totalPrice`  | REAL    | Total de la orden.                    |
| `type`        | TEXT    | `import`, `export`, `house`, `trash`. |
| `paymentType` | TEXT    | `cash` o `card`.                      |
| `createdAt`   | TEXT    | ISO 8601.                             |

### Movement

Línea de detalle de una orden.

| Campo          | Tipo    | Descripción                                                    |
| -------------- | ------- | -------------------------------------------------------------- |
| `id`           | TEXT PK | UUID.                                                          |
| `productId`    | TEXT FK | Referencia a `Product` con `ON DELETE CASCADE`.                |
| `currentPrice` | REAL    | Costo (importación) o precio de venta (export) en ese momento. |
| `quantity`     | REAL    | Cantidad del movimiento.                                       |
| `orderId`      | TEXT FK | Referencia a `Order` con `ON DELETE CASCADE`.                  |

### Settings

Configuración global, una sola fila `system-settings`.

| Campo     | Tipo        | Descripción                             |
| --------- | ----------- | --------------------------------------- |
| `name`    | TEXT UNIQUE | `system-settings`.                      |
| `revenue` | REAL        | Porcentaje de ganancia. Por defecto 30. |
| `theme`   | TEXT        | `dark`, `light`, `device`.              |
| `lockPin` | TEXT        | Hash bcrypt del PIN, o `NULL`.          |

### BudgetMovement

Movimientos de caja.

| Campo         | Tipo    | Descripción           |
| ------------- | ------- | --------------------- |
| `id`          | TEXT PK | UUID.                 |
| `amount`      | REAL    | Importe.              |
| `type`        | TEXT    | `in` u `out`.         |
| `description` | TEXT    | Descripción opcional. |
| `createdAt`   | TEXT    | ISO 8601.             |

### SecureApp

Estado de la licencia.

| Campo              | Tipo        | Descripción               |
| ------------------ | ----------- | ------------------------- |
| `name`             | TEXT UNIQUE | `application-info`.       |
| `expiration`       | TEXT        | Fecha de vencimiento ISO. |
| `lastPing`         | TEXT        | Último latido registrado. |
| `licenseEncrypted` | TEXT        | Clave cifrada para el QR. |
| `licenseHash`      | TEXT        | Hash bcrypt de la clave.  |

## Relaciones

```text
Product 1 ─── N ImportInformation   (por productId, sin FK)
Product 1 ─── N Movement            (FK con CASCADE)
Order   1 ─── N Movement            (FK con CASCADE)
```

`Settings`, `BudgetMovement` y `SecureApp` son tablas independientes.

## Tipos de orden

| Tipo     | Origen  | Significado                                                    |
| -------- | ------- | -------------------------------------------------------------- |
| `import` | Almacén | Entrada de mercancía (nuevo producto o importación adicional). |
| `export` | POS     | Venta.                                                         |
| `house`  | Almacén | Consumo a cuenta de la casa (sin cobro).                       |
| `trash`  | —       | Reservado; no se usa actualmente en los flujos principales.    |

## Notas

- `ImportInformation.productId` no tiene FK; la integridad se mantiene en los servicios.
- `Product.quantity` es la fuente de verdad para stock; `ImportInformation.quantity` representa los lotes restantes.
- Las fechas se guardan como texto ISO, lo que permite ordenar lexicográficamente.
- El archivo de base de datos está en `data.db` (desarrollo) o `userData/data.db` (producción).

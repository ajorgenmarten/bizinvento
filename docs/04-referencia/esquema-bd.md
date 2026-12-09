---
title: Esquema de base de datos
sidebar_position: 1
---

# Esquema de base de datos

La base de datos se define en `src/main/commons/sql/create-tables.sql` y también en el script embebido de `src/main/commons/services/db.ts`.

## DDL completo

```sql
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS SecureApp (
  name TEXT NOT NULL UNIQUE,
  expiration TEXT,
  lastPing TEXT,
  licenseEncrypted TEXT,
  licenseHash TEXT
);

CREATE TABLE IF NOT EXISTS Product (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  quantity REAL NOT NULL,
  price REAL NOT NULL,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Settings (
  name TEXT NOT NULL UNIQUE,
  revenue REAL,
  theme TEXT NOT NULL,
  lockPin TEXT
);

CREATE TABLE IF NOT EXISTS ImportInformation (
  id TEXT PRIMARY KEY,
  productId TEXT NOT NULL,
  cost REAL NOT NULL,
  quantity REAL NOT NULL,
  createdAt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS "Order" (
  id TEXT PRIMARY KEY,
  totalPrice REAL NOT NULL,
  type TEXT NOT NULL,
  paymentType TEXT NOT NULL,
  createdAt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Movement (
  id TEXT PRIMARY KEY,
  productId TEXT NOT NULL,
  currentPrice REAL NOT NULL,
  quantity REAL NOT NULL,
  orderId TEXT NOT NULL,
  FOREIGN KEY (productId) REFERENCES Product(id) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (orderId) REFERENCES "Order"(id) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS BudgetMovement (
  id TEXT PRIMARY KEY,
  amount REAL NOT NULL,
  type TEXT NOT NULL,
  description TEXT,
  createdAt TEXT NOT NULL
);

INSERT OR IGNORE INTO Settings
VALUES ('system-settings', 30, 'device', NULL);
```

## Notas por tabla

### SecureApp

- Fila única con `name = 'application-info'`.
- `expiration` y `lastPing` son fechas ISO.
- `licenseEncrypted` es el payload AES del QR.
- `licenseHash` es el hash bcrypt de la clave de 6 caracteres.

### Product

- `slug` es único y se genera normalizando el nombre (minúsculas, sin acentos, espacios → guiones).
- `quantity` es la existencia actual.
- `price` es el precio de venta por unidad.

### ImportInformation

- Lotes de importación.
- Sin FK declarada hacia `Product`; la relación es lógica.
- Se consume FIFO en ventas y cuentas de la casa.

### Order

- `type` ∈ `import`, `export`, `house`, `trash`.
- `paymentType` ∈ `cash`, `card`.
- Se usa entre comillas dobles porque `Order` es palabra reservada en SQL.

### Movement

- `currentPrice` significa costo para importaciones y precio de venta para exportaciones.
- `ON DELETE CASCADE` elimina movimientos al borrar producto u orden.
- No guarda el lote de importación de origen.

### Settings

- Fila única `system-settings`.
- `lockPin` es el hash bcrypt o `NULL`.

### BudgetMovement

- `type` ∈ `in`, `out`.
- `description` puede ser `NULL`.
- No tiene FK con órdenes.

## Índices

El esquema no declara índices adicionales. Las consultas frecuentes usan:

- `Product.slug` (UNIQUE, índice implícito).
- `Movement.productId`, `Movement.orderId` (sin índice explícito).
- `ImportInformation.productId` (sin índice explícito).
- `BudgetMovement.createdAt` (sin índice explícito).

Si el volumen crece, conviene añadir índices en `Movement(orderId)`, `Movement(productId)`, `ImportInformation(productId)` y `BudgetMovement(createdAt)`.

## Configuración de SQLite

En `db.ts`:

```ts
this._db.pragma('journal_mode=WAL')
this._db.pragma('foreign_keys=ON')
```

WAL mejora la concurrencia de lectura/escritura. `foreign_keys=ON` habilita las cascadas declaradas.

## Migraciones

No hay migraciones versionadas. Las tablas se crean con `IF NOT EXISTS`, por lo que los cambios de esquema en el futuro requerirán una estrategia de migración manual o una herramienta como `drizzle`/`knex`.

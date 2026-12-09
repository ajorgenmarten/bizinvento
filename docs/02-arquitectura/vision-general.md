---
title: Visión general
sidebar_position: 1
---

# Visión general de la arquitectura

BizInvento sigue la arquitectura típica de Electron con tres procesos/contextos:

```text
┌─────────────────────────────────────────────────────────────┐
│ Renderer (React + TypeScript)                               │
│  pages → contexts → components → window.electron.ipcRenderer│
└───────────────────────────┬─────────────────────────────────┘
                            │ IPC (invoke / send)
┌───────────────────────────▼─────────────────────────────────┐
│ Preload                                                     │
│  expone electronAPI de @electron-toolkit/preload            │
└───────────────────────────┬─────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────┐
│ Main (Node.js + electron-injector)                          │
│  Controllers → Services → Repositories → better-sqlite3     │
└─────────────────────────────────────────────────────────────┘
```

## Responsabilidades

- **Renderer:** interfaz de usuario, estado de React, validación de formularios con Zod y llamadas IPC. No accede directamente a la base de datos.
- **Preload:** expone `window.electron` de forma segura. No contiene lógica de negocio.
- **Main:** arranque de Electron, ventana, inyección de dependencias, validación de DTOs, lógica de negocio, transacciones SQLite, licencias y seguridad.

## Capas del proceso principal

1. **Controllers** (`src/main/app/controllers`): declaran canales IPC con `@Controller(prefijo)` y `@OnInvoke(nombre)` o `@OnSend(nombre)`. Reciben payloads tipados con `@Payload()`.
2. **Services** (`src/main/app/services`): reglas de negocio. Orquestan repositorios y clases de dominio. Lanzan errores con mensajes de usuario.
3. **Repositories** (`src/main/app/repositories`): SQL y transacciones. Usan `SQLite.prepare(...)` o `SQLite.transaction(...)`.
4. **Domain types** (`src/main/app/types`): clases con lógica (Product, Order, Movement, ImportInformation, Settings, SecureApp) e interfaces.
5. **DTOs** (`src/main/app/dtos`): validación de entrada con `class-validator`. `DtoFilter` captura `DataValidationError`.

## Flujo típico de una operación

Ejemplo: registrar una venta desde el POS.

1. El renderer arma el carrito y llama `pos:sale`.
2. `PosController` valida el payload con `SaleDto`.
3. `PosService.sale` consulta productos, crea una orden `export`, agrega movimientos y descuenta stock.
4. `PosRepository.saleTransaction` ejecuta la transacción: inserta orden y movimientos, actualiza productos y, si es efectivo, registra el ingreso en caja.
5. `PosService` descuenta la información de importación (FIFO).
6. El renderer refresca el inventario y muestra confirmación.

## Principios

- Una sola fuente de verdad para datos: SQLite en el proceso main.
- Validación en la frontera (DTOs) y también en UI (Zod).
- Operaciones que afectan varias tablas usan transacciones.
- El renderer nunca recibe secretos como el hash del PIN.
- Las rutas y módulos se protegen con licencia y, opcionalmente, PIN.

---
title: Glosario
sidebar_position: 3
---

# Glosario

| Término                  | Significado                                                                     |
| ------------------------ | ------------------------------------------------------------------------------- |
| **Almacén**              | Módulo de inventario (`/warehouse`).                                            |
| **bcrypt**               | Algoritmo de hash usado para licencias y PIN.                                   |
| **better-sqlite3**       | Driver SQLite síncrono usado en el proceso principal.                           |
| **Caja / Presupuesto**   | Saldo disponible y movimientos de efectivo (`BudgetMovement`).                  |
| **Costo de importación** | Costo unitario de un lote de mercancía.                                         |
| **DTO**                  | Objeto de transferencia de datos; valida payloads IPC.                          |
| **electron-injector**    | Librería de DI y decoradores IPC usada en main.                                 |
| **export**               | Tipo de orden para ventas.                                                      |
| **FIFO**                 | “First In, First Out”; los lotes más antiguos se consumen primero.              |
| **house**                | Tipo de orden para consumo a cuenta de la casa (sin cobro).                     |
| **import**               | Tipo de orden para entradas de mercancía.                                       |
| **ImportInformation**    | Lote de importación con costo y cantidad restante.                              |
| **IPC**                  | Comunicación entre procesos de Electron.                                        |
| **Licencia**             | Derecho de uso validado por `SecureApp`.                                        |
| **Movement**             | Línea de detalle de una orden.                                                  |
| **Order**                | Cabecera de una operación (import, export, house).                              |
| **PIN**                  | Código numérico de 6 dígitos para desbloquear módulos.                          |
| **POS**                  | Punto de venta (`/pos`); no requiere PIN.                                       |
| **Renderer**             | Proceso de interfaz (React).                                                    |
| **revenue**              | Porcentaje de ganancia configurado.                                             |
| **slug**                 | Versión normalizada del nombre de un producto, usada para búsquedas y unicidad. |
| **Stock**                | Cantidad disponible de un producto (`Product.quantity`).                        |
| **trash**                | Tipo de orden reservado, no usado en los flujos actuales.                       |
| **WAL**                  | Write-Ahead Logging de SQLite, activado para mejorar concurrencia.              |

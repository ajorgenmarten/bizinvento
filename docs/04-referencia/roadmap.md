---
title: Roadmap
sidebar_position: 5
---

# Roadmap

Este documento resume el estado funcional y las mejoras pendientes detectadas en el código y en `.todo`.

## Implementado

- Gestión de productos: alta, edición, importación adicional, eliminación.
- Cuenta de la casa (consumo sin cobro).
- Inventario con búsqueda, paginación e indicadores.
- Punto de venta con carrito, stock, efectivo/transferencia y cambio.
- Registro de ventas y movimientos.
- Eliminación de órdenes y movimientos de venta con restauración de stock.
- Indicadores de ventas y distribución por método de pago.
- Presupuesto de caja: entradas, salidas, saldo e historial.
- Entrada automática a caja por ventas en efectivo.
- Ajustes de tema y porcentaje de ganancia.
- Seguridad con PIN de 6 dígitos (todos los módulos excepto POS).
- Activación de licencia con QR y clave de 6 caracteres.
- Empaquetado para Windows, macOS y Linux.

## Pendiente / ideas

### Ventas y finanzas

- Ganancia real por periodo (requiere costo de venta por lote).
- Movimientos de dinero más detallados (ingresos, retiros, ajustes).
- Reverso del movimiento de caja al eliminar una venta en efectivo.
- Eliminación/edición de movimientos de presupuesto.
- Reportes exportables (CSV/PDF).
- Impresión o envío de recibos.
- Descuentos, impuestos y clientes.

### Inventario

- Reconstrucción exacta del lote de origen al eliminar una venta (guardar `importInformationId` en `Movement`).
- Alertas de stock mínimo configurables.
- Códigos de barras / lector.
- Transferencias entre almacenes.
- Ajustes de inventario con auditoría.

### Plataforma y calidad

- Migraciones de base de datos versionadas.
- Pruebas unitarias de servicios y repositorios.
- Pruebas end-to-end del flujo de venta y activación.
- Validación de sesión de PIN en cada canal IPC (no solo en rutas).
- Límite de intentos y bloqueo temporal del PIN.
- Gestión segura de `CIPHER_KEY` y secretos de compilación.
- Copias de seguridad y restauración de la base de datos.
- Firma de código y notarización para distribución.
- Endpoint real de actualizaciones (`electron-updater`).
- Limpieza de archivos borrador (`*-copy.tsx`).

### Experiencia de usuario

- Estados de carga y vacío homogéneos en todos los módulos.
- Accesibilidad: revisión de foco, etiquetas y contraste.
- Atajos de teclado en POS.
- Modo offline explícito y recuperación ante errores de datos.

---
title: Panel principal
sidebar_position: 3
---

# Panel principal

La ruta `/` muestra el panel de inicio de BizInvento.

## Elementos

- **Saludo dinámico** según la hora: “Buenos días”, “Buenas tardes” o “Buenas noches”.
- **Fecha actual** formateada en español (día de la semana, día y mes).
- **Accesos a módulos** en tarjetas:
  - Ventas: registro y reportes.
  - POS: punto de venta.
  - Almacén: inventario y stock.
  - Ajustes: configuración del sistema.
- **Cabecera** con navegación y estado de licencia.
- **Pie** con versión de la aplicación (`v1.0.0`).

## Protecciones

El panel requiere licencia activa y, si está configurado, PIN. Consulta [Seguridad con PIN](./seguridad-pin.md).

## Navegación

La cabecera (`AppHeader`) está presente en todos los módulos y muestra enlaces a POS, Almacén, Ventas y Ajustes, además del indicador de licencia.

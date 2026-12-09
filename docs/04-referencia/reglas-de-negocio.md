---
title: Reglas de negocio
sidebar_position: 2
---

# Reglas de negocio

Este documento consolida las reglas implementadas en los servicios del proceso principal.

## Productos e inventario

- El nombre se normaliza a `slug`; dos productos con el mismo slug se consideran el mismo producto.
- Al agregar un producto existente, se suma la cantidad y se actualiza el precio de venta.
- La cantidad de un producto no puede ser negativa; `Product.restQuantity` lanza error si no hay stock suficiente.
- El precio de venta y el costo se manejan con dos decimales en la UI.
- El porcentaje de ganancia (`revenue`) sugiere el precio: `costo + costo × revenue / 100`.
- `Product.quantity` es la fuente de verdad del stock; `ImportInformation` describe los lotes restantes.

## Importaciones y lotes

- Cada importación crea una orden `import` con movimiento valorado al costo.
- La información de importación se agrupa por producto y costo:
  - Si no hay lote previo o el costo cambió, se crea uno nuevo.
  - Si el último lote tiene el mismo costo, se suma la cantidad.
- El consumo de lotes es **FIFO**: del más antiguo al más reciente.
- Los lotes agotados se eliminan.
- El costo del inventario se calcula con `SUM(cost × quantity)` de los lotes.

## Ventas

- Solo se venden productos con stock (`quantity > 0`).
- Todas las líneas deben existir en la base de datos.
- Se crea una orden `export` con tipo de pago `cash` o `card`.
- Cada línea genera un movimiento con `currentPrice = Product.price` y `quantity = count`.
- Se descuenta stock y se consumen lotes FIFO.
- Si el pago es efectivo, se registra una entrada en caja por el total de la orden con descripción `Punto de venta`.
- Si el pago es transferencia, no se registra movimiento de caja.

## Eliminación de ventas

- Solo se pueden eliminar órdenes y movimientos de tipo `export`.
- Eliminar una orden:
  - Devuelve cantidades al stock.
  - Restaura lotes: suma al lote más antiguo o crea uno nuevo con el último costo de importación.
  - Elimina movimientos y la orden.
- Eliminar un movimiento:
  - Devuelve la cantidad al stock y restaura lotes.
  - Resta `currentPrice × quantity` al total de la orden.
  - Elimina el movimiento.
- La eliminación **no revierte** el movimiento de caja de una venta en efectivo.
- La restauración no reconstruye el lote original (no se guarda en `Movement`).

## Cuenta de la casa

- Requiere producto y al menos un lote de importación.
- Descuenta stock.
- Crea una orden `house` valorada al precio de venta actual.
- Consume lotes FIFO.

## Eliminación de productos

- Elimina movimientos y lotes del producto.
- Ajusta el total de las órdenes relacionadas restando `currentPrice × quantity`.
- Elimina las órdenes cuyo total quede en 0 o menos.
- Elimina el producto.
- Todo ocurre en una transacción.

## Presupuesto de caja

- El saldo se calcula como `totalIn - totalOut` sobre todos los movimientos.
- Las salidas manuales no pueden superar el saldo actual.
- Los importes deben ser mayores que 0.
- La descripción tiene un máximo de 120 caracteres.
- Las entradas del POS son automáticas y no editables.
- No hay eliminación de movimientos de caja.

## Licencia

- La licencia se valida en el main.
- Activación con clave de 6 caracteres que coincide con el hash bcrypt.
- La activación extiende la expiración 30 días.
- El `ping` actualiza `lastPing` y detecta retrocesos de reloj.
- El aviso de vencimiento se activa a los 5 días o menos.

## Seguridad con PIN

- PIN de exactamente 6 dígitos numéricos.
- Se guarda con bcrypt (coste 12).
- La verificación se hace en el main.
- Almacén, Ventas y Ajustes requieren PIN cuando está activo. El Panel principal y el POS no lo requieren.
- El desbloqueo dura la sesión de la aplicación.
- No hay límite de intentos.

## Validación y errores

- Los DTOs validan tipo, longitud, rango y formato antes de llegar al servicio.
- Los errores de validación se devuelven como `{ message }`.
- Los errores de negocio se lanzan como `Error` con mensajes en español.
- Las operaciones multi-tabla usan transacciones para mantener consistencia.

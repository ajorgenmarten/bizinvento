---
title: Punto de venta
sidebar_position: 4
---

# Punto de venta (POS)

El **Punto de venta** sirve para cobrar a los clientes de forma rápida. Es el único módulo que **no solicita PIN**, incluso cuando el bloqueo está activo, para que las ventas no se retrasen.

## Pantalla del POS

La pantalla se divide en dos partes:

- **Productos:** catálogo de artículos con existencias. Puedes buscarlos por nombre.
- **Venta actual:** el carrito con los productos que vas a cobrar.

En la cabecera verás el indicador **Caja abierta** y el número de productos disponibles en el inventario.

### Estados de un producto

Cada tarjeta muestra el nombre, el precio y una etiqueta con las existencias:

- **N disp.:** hay N unidades disponibles.
- **Agotado:** no hay existencias y el producto no se puede añadir.
- Etiqueta amarilla: quedan **10 unidades o menos**.

## Agregar productos al carrito

1. Busca el producto en el cuadro **Buscar producto**.
2. Pulsa la tarjeta del producto para añadirlo al carrito.
3. Si vuelves a pulsarlo, se suma una unidad más, sin superar las existencias disponibles.

En el carrito puedes ajustar la cantidad:

- Usa **−** y **+** para disminuir o aumentar.
- Escribe directamente la cantidad en el campo central.
- Pulsa el icono del basurero para quitar el producto.

El total se actualiza automáticamente. La tarjeta **Venta actual** muestra cuántos artículos llevas y el importe total.

## Cobrar una venta

1. Con los productos en el carrito, pulsa **Cobrar**.
2. Se abrirá el diálogo **Confirmar cobro**.
3. Elige la forma de pago:

### Pago en efectivo

1. Escribe el **Dinero recibido**.
2. Si el cliente paga el importe exacto, pulsa **Exacto** para completar el campo automáticamente.
3. La aplicación calcula el **Cambio a devolver**.
4. Si el dinero recibido es menor que el total, aparecerá el mensaje **“El dinero recibido debe ser igual o mayor al total”** y no podrás confirmar.
5. Pulsa **Confirmar venta**.

### Pago por transferencia

1. Activa el interruptor **Pago por transferencia**.
2. Ya no se calcula cambio.
3. Pulsa **Confirmar venta**.

:::tip
El pago por transferencia **no genera una entrada automática en la caja**. Si necesitas reflejar ese dinero en el presupuesto, regístralo manualmente desde la pestaña **Presupuesto** de Ventas.
:::

## Después de confirmar

Si todo sale bien:

- Aparecerá el mensaje **“Venta registrada correctamente”**.
- El carrito se vaciará.
- Las existencias se descontarán del inventario.
- La venta aparecerá en el módulo **Ventas**.
- Si el pago fue en efectivo, se creará una entrada automática en la caja con la descripción **“Punto de venta”**.

La confirmación permanece visible unos segundos y luego desaparece.

## Qué hacer si no puedes cobrar

| Situación                                     | Qué revisar                                                                                                                                   |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| El producto no aparece                        | Puede no tener existencias. Los productos con cantidad 0 no se muestran. Repón el stock desde **Almacén**.                                    |
| No aparece **Cobrar**                         | El carrito está vacío. Añade al menos un producto.                                                                                            |
| El botón **Confirmar venta** está desactivado | En efectivo, el dinero recibido es menor que el total. Corrige el importe o activa el pago por transferencia.                                 |
| Aparece un mensaje de error al confirmar      | Revisa que los productos tengan existencias y que su información de importación esté registrada. Si el problema continúa, contacta a soporte. |

## Buenas prácticas

- Verifica el total y la cantidad de artículos antes de confirmar.
- Cuenta el dinero recibido fuera del sistema y luego escríbelo; no confíes solo en el cambio calculado.
- No cierres la aplicación mientras el diálogo de cobro esté abierto.
- Si cobras por transferencia, registra la entrada correspondiente en la caja si llevas el control del efectivo y las cuentas por separado.

:::note
El POS no emite facturas ni guarda datos del cliente. Registra la venta, los productos, las cantidades, el precio y la forma de pago.
:::

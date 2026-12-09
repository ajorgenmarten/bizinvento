---
title: Punto de venta (POS)
sidebar_position: 5
---

# Punto de venta (POS)

Ruta: `/pos`

El POS permite registrar ventas rápidas. Es el único módulo que **no requiere PIN**, aunque sí requiere licencia activa.

## Interfaz

### Catálogo de productos

- Cuadrícula de productos con nombre, precio y stock disponible.
- Búsqueda con debounce de 250 ms.
- Paginación de 20 productos por página.
- Productos agotados deshabilitados.
- Indicador de stock bajo: ≤ 10 unidades.

### Carrito

- Al hacer clic en un producto se agrega al carrito.
- La cantidad se limita al stock disponible.
- Se puede aumentar, disminuir, escribir la cantidad o eliminar el producto.
- El total se calcula como `Σ precio × cantidad`.

### Cobro

El botón **Cobrar** abre el diálogo de confirmación:

- **Efectivo** (por defecto): se introduce el dinero recibido y se calcula el cambio.
- **Transferencia:** se activa el interruptor y no se calcula cambio.
- El botón **Confirmar venta** se habilita si es transferencia o si el dinero recibido cubre el total.
- El atajo **Exacto** rellena el importe total.

## Procesamiento de la venta

El renderer llama:

```ts
window.electron.ipcRenderer.invoke('pos:sale', {
  items: cart.map(({ id, count }) => ({ id, count })),
  paymentType: payWithCard ? 'card' : 'cash'
})
```

En el main (`PosService.sale`):

1. Se consultan los productos con `quantity > 0`.
2. Se exige que todos los productos del carrito existan.
3. Se crea una orden `export` con el tipo de pago.
4. Por cada ítem se agrega un movimiento con el precio de venta actual y se descuenta el stock.
5. Se ejecuta una transacción que:
   - Inserta la orden.
   - Inserta los movimientos.
   - Actualiza `Product.quantity` y `Product.updatedAt`.
   - Si el pago es **efectivo**, registra un `BudgetMovement` de tipo `in` con descripción `Punto de venta`.
6. Se descuenta la información de importación por **FIFO**:
   - Se recorren los lotes del más antiguo al más reciente.
   - Los lotes agotados se eliminan.
   - Los lotes parciales se actualizan.

## Resultado en la UI

- Se cierra el diálogo de cobro.
- Se limpia el carrito y la búsqueda.
- Se refresca el inventario.
- Se muestra “Venta registrada correctamente” durante 2.5 segundos.
- Los errores se muestran con un toast.

## Reglas y limitaciones

- `count` debe ser entero ≥ 1.
- El pago solo admite `cash` o `card`.
- Si un producto no tiene registros de importación, la venta puede fallar después de haber insertado la orden (el descuento FIFO ocurre fuera de la transacción principal). Es una inconsistencia conocida.
- Las ventas en efectivo impactan la caja; las ventas por transferencia no.
- No se registra cliente ni descuentos.

---
title: Almacén
sidebar_position: 4
---

# Almacén

Ruta: `/warehouse`

El módulo de Almacén administra productos, existencias, precios y costos de importación.

## Indicadores

La parte superior muestra cuatro tarjetas calculadas en el main (`warehouse:get-stats`):

| Indicador           | Cálculo                                                     |
| ------------------- | ----------------------------------------------------------- |
| Productos           | `COUNT(*)` de `Product`.                                    |
| Unidades en stock   | `SUM(quantity)` de productos con `quantity > 0`.            |
| Valor de venta      | `SUM(price * quantity)`.                                    |
| Costo de inventario | `SUM(ImportInformation.cost * ImportInformation.quantity)`. |

## Tabla de inventario

- Búsqueda por nombre con debounce de 250 ms.
- Paginación de 20 productos por página (la página empieza en 1).
- Solo se listan productos con `quantity > 0`.
- Columnas: producto, cantidad, precio de venta, costo de importación y acciones.
- Indicador de stock: rojo si es 0, ámbar si es ≤ 10, verde en caso contrario.
- El costo mostrado es el del último movimiento de importación del producto.

## Acciones

### Agregar producto

Formulario con:

- Nombre (3–100 caracteres; letras, números, espacios, guiones, puntos y guiones bajos).
- Costo de importación por unidad (≥ 0, dos decimales).
- Cantidad (entero ≥ 1).
- Precio de venta (≥ 0.01, dos decimales).

El precio se sugiere automáticamente a partir del costo y el porcentaje de ganancia configurado:

```text
precio = costo + costo * (revenue / 100)
```

Al guardar:

- Si el `slug` del nombre no existe, se crea el producto, una orden `import` y su movimiento.
- Si ya existe, se suma la cantidad, se actualiza el precio y se registra otra orden `import`.
- Se registra/actualiza la información de importación (ver abajo).

### Editar producto

Permite cambiar el nombre y el precio de venta. No modifica stock ni costo de importación.

### Importar más

Suma cantidad, actualiza el precio y crea una orden `import` con el costo indicado. También registra información de importación.

### Cuenta de la casa

Descuenta unidades del inventario sin cobro:

- Verifica que exista el producto y al menos un registro de importación.
- Crea una orden `house` con el precio de venta actual.
- Descuenta stock y consume información de importación por FIFO.

### Eliminar producto

- Elimina movimientos, información de importación y el producto.
- Ajusta el total de las órdenes relacionadas restando el importe de los movimientos del producto.
- Elimina las órdenes cuyo total quede en 0 o menos.
- La operación es transaccional.

## Información de importación (lotes)

`ImportInformation` guarda lotes con costo y cantidad restante. Se usa para:

- Calcular el costo del inventario.
- Consumir stock por FIFO en ventas y cuentas de la casa.

Al importar:

- Si no existe un lote previo o el costo cambió, se crea un lote nuevo.
- Si el último lote tiene el mismo costo, se le suma la cantidad.

## Validaciones

- Las validaciones de UI usan Zod.
- El main valida con DTOs:
  - `AddProductDto`: nombre no vacío, cantidad ≥ 1, precio y costo numéricos.
  - `AddMoreDto`: UUID, cantidad ≥ 1, precio y costo numéricos.
  - `EditProductDto`: UUID, nombre ≥ 3, precio ≥ 0.
  - `HouseAccountDto`: UUID, cantidad ≥ 1.
  - `DeleteProductDto`: UUID.

## Errores frecuentes

- “El producto no se encuentra registrado”.
- “No hay registros de información de importación de este producto”.
- “No se dispone de la cantidad necesaria de …”.

---
title: Almacén
sidebar_position: 3
---

# Almacén

El módulo **Almacén** es el centro del inventario. Desde aquí registras los productos, controlas las existencias, actualizas precios y dejas constancia de los productos que se usan en la casa.

Si el bloqueo por PIN está activo, al entrar se solicitará el PIN de 6 dígitos.

## Resumen del inventario

En la parte superior verás cuatro indicadores:

| Indicador               | Qué significa                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------- |
| **Productos**           | Cantidad de productos registrados en el sistema.                                                  |
| **Unidades en stock**   | Suma de las existencias disponibles de todos los productos.                                       |
| **Valor de venta**      | Dinero que obtendrías si vendieras todas las existencias al precio de venta actual.               |
| **Costo de inventario** | Dinero invertido en las existencias que todavía están disponibles, según su costo de importación. |

## Listado de productos

La tabla **Inventario** muestra los productos que tienen existencias. Las columnas son:

- **Producto:** nombre del artículo.
- **Cantidad:** existencias disponibles. El punto de color indica el estado:
  - **Verde:** más de 10 unidades.
  - **Amarillo:** entre 1 y 10 unidades.
  - **Rojo:** sin existencias.
- **Precio de venta:** precio al que se cobra en el POS.
- **Costo de importación:** último costo registrado por unidad.
- **Acciones:** editar, importar más, descontar a cuenta de la casa o eliminar.

Para encontrar un producto, escribe su nombre en el buscador **Buscar producto**. Si hay muchas páginas, usa los controles de paginación en la parte inferior.

:::note
Los productos cuya cantidad llega a **0** dejan de aparecer en la lista. Para reponerlos, usa **Agregar producto** y escribe exactamente el mismo nombre; la aplicación reconocerá el producto existente y sumará la nueva cantidad.
:::

## Agregar un producto

1. Pulsa **Agregar producto** en la esquina superior derecha.
2. Completa el formulario **Nuevo producto**:

| Campo                               | Qué escribir                                                                                                                                     |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Nombre**                          | Nombre del producto. Debe tener entre 3 y 100 caracteres.                                                                                        |
| **Costo de importación por unidad** | Lo que cuesta traer una unidad. Puede ser 0.                                                                                                     |
| **Cantidad**                        | Unidades que entran al inventario. Debe ser un número entero mayor que 0.                                                                        |
| **Precio de venta**                 | Precio de venta al público. Se calcula automáticamente a partir del costo y del porcentaje de ganancia configurado en Ajustes. Puedes cambiarlo. |

3. Revisa el **precio de venta** sugerido. Si el costo cambia, el precio se vuelve a calcular.
4. Pulsa **Guardar producto**.

Si ya existe un producto con el mismo nombre, la aplicación **suma la cantidad** y actualiza el precio de venta en lugar de crear un duplicado.

### Límites y validaciones

- El nombre solo admite letras, números, espacios, guiones, puntos y guiones bajos.
- La cantidad debe ser un número entero entre 1 y 999999.
- El precio de venta debe ser mayor que 0 y tener como máximo 2 decimales.
- El costo de importación no puede ser negativo y admite como máximo 2 decimales.

## Acciones sobre un producto

Cada fila tiene cuatro botones. Pasa el cursor sobre ellos para ver su nombre.

### Editar

Permite cambiar el **nombre** y el **precio de venta**. No cambia la cantidad ni el costo de importación.

1. Pulsa el icono del lápiz.
2. Modifica el nombre o el precio.
3. Pulsa **Guardar cambios**.

### Importar más

Sirve para reponer existencias de un producto que ya existe.

1. Pulsa el icono del paquete con el signo **+**.
2. El nombre aparece bloqueado.
3. Escribe el **costo de importación por unidad**, la **cantidad** que entra y, si lo deseas, ajusta el **precio de venta** sugerido.
4. Pulsa **Guardar producto**.

La cantidad indicada se **suma** a las existencias actuales. Esta acción también registra el costo de la nueva importación para calcular correctamente las ganancias y el costo del inventario.

### Cuenta de la casa

Registra productos que se usan para beneficio personal o de la casa, sin cobrarlos como venta.

1. Pulsa el icono de la casa.
2. Escribe la **cantidad** que se va a descontar. No puede superar las existencias disponibles.
3. Pulsa **Descontar**.

La cantidad se resta del inventario y no genera ingresos en la caja.

### Eliminar

Elimina el producto y **todos sus datos relacionados**. Esta acción también afecta las estadísticas de venta y no se puede deshacer.

1. Pulsa el icono del basurero.
2. Lee el mensaje de confirmación.
3. Pulsa **Eliminar** para confirmar o **Cancelar** para conservar el producto.

:::warning
Eliminar un producto es definitivo. Si solo quieres dejar de venderlo, no lo elimines: deja que su cantidad llegue a 0 o mantén el producto con un precio actualizado.
:::

## Buenas prácticas

- Registra el **costo real de importación** de cada lote. Así el precio sugerido y el costo del inventario serán más precisos.
- Revisa los puntos amarillos y rojos antes de abrir el negocio.
- Usa **Cuenta de la casa** en lugar de registrar una venta falsa cuando tomes productos para uso personal.
- No elimines productos con historial de ventas si puedes evitarlo; conservar el historial facilita revisar los resultados del negocio.

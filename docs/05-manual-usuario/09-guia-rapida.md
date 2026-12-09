---
title: Guía rápida diaria
sidebar_position: 9
---

# Guía rápida diaria

Esta página resume la rutina recomendada para usar BizInvento durante un día de trabajo. Está pensada para imprimirse o consultarse rápidamente.

## Al abrir el negocio

1. **Enciende el equipo** y verifica que la fecha y la hora sean correctas.
2. **Abre BizInvento** y comprueba el indicador de la cabecera:
   - **Licencia activa:** todo en orden.
   - **Licencia inactiva:** activa o renueva la licencia antes de continuar.
3. **Entra a Ventas → Presupuesto** y revisa el **Saldo actual**. Si falta el fondo de caja, usa **Agregar presupuesto**.
4. **Entra a Almacén** y revisa los puntos amarillos y rojos. Repón lo necesario con **Importar más**.
5. Si el bloqueo por PIN está activo, escribe tu PIN de 6 dígitos al entrar a Almacén, Ventas o Ajustes. El POS y el Panel principal no lo piden.

## Durante el día

### Cobrar una venta

1. Entra al **POS**.
2. Busca el producto y pulsa su tarjeta para añadirlo al carrito.
3. Ajusta la cantidad con **−** y **+** si hace falta.
4. Pulsa **Cobrar**.
5. Si el pago es en efectivo, escribe el **Dinero recibido** y verifica el **Cambio a devolver**.
6. Si el pago es por transferencia, activa **Pago por transferencia**.
7. Pulsa **Confirmar venta** y espera el mensaje **“Venta registrada correctamente”**.

### Reponer existencias

1. Entra a **Almacén**.
2. Busca el producto y pulsa el icono **Importar más**.
3. Escribe el costo de importación, la cantidad que entra y revisa el precio sugerido.
4. Pulsa **Guardar producto**.

### Registrar un gasto o retiro de caja

1. Entra a **Ventas → Presupuesto**.
2. Pulsa **Retirar**.
3. Escribe el importe y una descripción clara.
4. Pulsa **Retirar**.

### Tomar un producto para la casa

1. Entra a **Almacén**.
2. Pulsa el icono de la casa en el producto.
3. Escribe la cantidad y pulsa **Descontar**.

## Al cerrar el día

1. **Cuenta el efectivo real** de la caja.
2. Entra a **Ventas → Presupuesto** y compara el **Saldo actual** con el dinero contado.
   - Si el sistema muestra **más dinero** del que hay, registra una **Salida** de ajuste.
   - Si el sistema muestra **menos dinero** del que hay, registra una **Entrada** de ajuste.
   - Antes de ajustar, revisa si faltó registrar un movimiento del día.
3. Entra a **Ventas → Órdenes** y revisa las ventas del día.
4. Si eliminas una venta en efectivo, registra también el ajuste correspondiente en la caja.
5. Anota o revisa los gastos del día.
6. Cierra la aplicación con el botón de cerrar de la ventana.

:::warning
No cierres la aplicación durante una venta a medio confirmar. Si el diálogo de cobro está abierto, pulsa **Cancelar** o termina la venta primero.
:::

## Rutina semanal

- Revisa los productos con pocas existencias.
- Actualiza precios si cambiaron los costos de importación.
- Revisa la pestaña **Resumen** de Ventas para conocer la distribución entre efectivo y transferencia.
- Comprueba que el porcentaje de ganancia de **Ajustes** siga siendo el adecuado.
- Verifica la fecha de vencimiento de la licencia y solicita la renovación si apareció el aviso.
- Si eliminas productos o ventas, revisa que las estadísticas sigan coincidiendo con tu control manual.

## Referencia rápida

| Si quieres…                     | Ve a…                    | Acción                                              |
| ------------------------------- | ------------------------ | --------------------------------------------------- |
| Cobrar a un cliente             | **POS**                  | Añadir productos → **Cobrar** → **Confirmar venta** |
| Ver las ventas del día          | **Ventas → Órdenes**     | Seleccionar una orden para ver el detalle           |
| Ver ingresos por forma de pago  | **Ventas → Resumen**     | Revisar las barras de efectivo y transferencia      |
| Controlar el efectivo           | **Ventas → Presupuesto** | Revisar el saldo y registrar entradas o salidas     |
| Añadir un producto nuevo        | **Almacén**              | **Agregar producto**                                |
| Reponer un producto             | **Almacén**              | Icono **Importar más**                              |
| Descontar producto para la casa | **Almacén**              | Icono de la casa → **Descontar**                    |
| Cambiar el PIN o el tema        | **Ajustes**              | Modificar y pulsar **Guardar cambios**              |
| Resolver una duda               | **Preguntas frecuentes** | Buscar el caso o el mensaje de error                |

## Reglas de oro

- **Una venta, un registro.** Si haces una venta de prueba, elimínala después y ajusta la caja si fue en efectivo.
- **La caja y las ventas son controles distintos.** Una venta por transferencia no entra automáticamente en la caja.
- **Eliminar no siempre corrige.** Borrar una venta devuelve el stock, pero no borra el movimiento de caja.
- **El stock manda.** Si un producto no aparece en el POS, revisa sus existencias en Almacén.
- **Guarda los cambios de Ajustes.** El tema, la ganancia y el PIN no se guardan solos.
- **Ante la duda, no borres.** Contacta a soporte antes de eliminar productos o ventas con historial.

## Flujo de una venta en cinco pasos

```text
Producto en Almacén
        ↓
POS: añadir al carrito
        ↓
Cobrar: efectivo o transferencia
        ↓
Confirmar venta
        ↓
Ventas: revisar la orden y, si aplica, la caja
```

## Si algo sale mal

1. No cierres la aplicación de inmediato.
2. Anota el mensaje exacto y lo que estabas haciendo.
3. Revisa esta guía y las [Preguntas frecuentes](./08-preguntas-frecuentes.md).
4. Si el problema continúa, contacta a soporte con la fecha, la hora y una captura de pantalla.

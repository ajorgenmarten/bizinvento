---
title: Ajustes
sidebar_position: 7
---

# Ajustes

En **Ajustes** puedes cambiar la apariencia de la aplicación, definir el porcentaje de ganancia y configurar el PIN de seguridad.

Si el bloqueo por PIN está activo, al entrar se solicitará el PIN.

## Apariencia

La tarjeta **Apariencia** permite elegir cómo se ve la aplicación:

| Opción      | Resultado                                                     |
| ----------- | ------------------------------------------------------------- |
| **Claro**   | Fondo claro y texto oscuro.                                   |
| **Oscuro**  | Fondo oscuro y texto claro.                                   |
| **Sistema** | Usa el tema claro u oscuro según la configuración del equipo. |

El cambio se aplica de inmediato, pero debes pulsar **Guardar cambios** para conservarlo la próxima vez que abras la aplicación.

## Ganancia

El **porcentaje de ganancia** se usa para calcular el precio de venta sugerido a partir del costo de importación.

- El valor permitido va de **0** a **1000**.
- Admite decimales, por ejemplo **25.5**.
- La fórmula es: **precio sugerido = costo de importación + (costo de importación × porcentaje ÷ 100)**.

Por ejemplo, con un costo de **100** y una ganancia del **30 %**, el precio sugerido será **130**.

Este porcentaje se aplica cuando:

- Registras un producto nuevo.
- Usas **Importar más** para reponer existencias.

El precio sugerido se puede modificar manualmente en el formulario. Cambiar el porcentaje **no actualiza automáticamente** los precios de los productos que ya existen.

## Seguridad

La tarjeta **Seguridad** controla el bloqueo por PIN.

### Activar el bloqueo por PIN

1. Activa el interruptor **Bloqueo por PIN**.
2. Aparecerá el campo **PIN de seguridad**.
3. Escribe exactamente **6 dígitos**. Solo se aceptan números.
4. Pulsa **Guardar cambios**.

El PIN se solicitará la próxima vez que abras la aplicación.

### Cambiar el PIN

1. Con el bloqueo ya activo, el campo aparece como **Nuevo PIN (opcional)**.
2. Escribe los 6 dígitos del nuevo PIN.
3. Pulsa **Guardar cambios**.

Si dejas el campo vacío, se mantiene el PIN actual.

### Desactivar el bloqueo

1. Desactiva el interruptor **Bloqueo por PIN**.
2. El campo del PIN se oculta.
3. Pulsa **Guardar cambios**.

A partir de ese momento no se pedirá PIN al entrar a los módulos.

:::warning
Si olvidas el PIN, no hay una opción de recuperación dentro de la aplicación. Contacta a soporte para restablecerlo.
:::

## Cómo funciona el PIN

- Debe tener **6 dígitos**.
- Se solicita al entrar a **Almacén**, **Ventas** y **Ajustes**.
- **El Punto de venta no solicita PIN**, para no retrasar el cobro.
- El **Panel principal** tampoco lo solicita: es la pantalla de acceso a los módulos.
- Una vez desbloqueado un módulo, los demás módulos protegidos se abren sin volver a pedir el PIN durante la misma sesión.
- Al cerrar y volver a abrir la aplicación, se solicitará de nuevo.
- El PIN se guarda de forma segura; no se muestra en pantalla.

:::note
Cambiar el PIN no cierra la sesión actual. El nuevo PIN se pedirá la próxima vez que abras la aplicación.
:::

## Guardar los cambios

Los cambios de **Apariencia**, **Ganancia** y **Seguridad** se guardan con el botón **Guardar cambios**.

- Si el botón no aparece, significa que ya guardaste y verás el mensaje **“Cambios guardados”**.
- Si el PIN no tiene 6 dígitos, aparecerá el mensaje **“El PIN debe tener exactamente 6 dígitos”** y no se guardará nada.
- Si cierras la aplicación sin guardar, los cambios de esta pantalla se pierden.

## Recomendaciones

- Define el porcentaje de ganancia antes de registrar productos.
- Usa un PIN que puedas recordar pero que no sea fácil de adivinar.
- Si varias personas usan la aplicación, comparte el PIN solo con quienes deban acceder a los módulos protegidos.
- Revisa el porcentaje de ganancia cuando cambien tus costos de importación.

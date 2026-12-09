---
title: Ajustes
sidebar_position: 8
---

# Ajustes

Ruta: `/settings`

La pantalla de Ajustes permite personalizar el tema, el porcentaje de ganancia y la seguridad con PIN.

## Apariencia

Selecciona entre:

- **Claro**
- **Oscuro**
- **Sistema** (sigue la preferencia del sistema operativo)

El tema se aplica de inmediato añadiendo o quitando la clase `dark` en `<html>`. En modo `device` se escucha el `matchMedia('(prefers-color-scheme: dark)')`.

## Ganancia

- Campo numérico de porcentaje (0–1000), con hasta dos decimales.
- Se usa para sugerir el precio de venta al importar productos:

```text
precio = costo + costo × (porcentaje / 100)
```

## Seguridad (PIN)

- Interruptor **Bloqueo por PIN**.
- Al activarlo se debe introducir un PIN de 6 dígitos.
- Si ya hay un PIN, se puede dejar el campo vacío para conservarlo o escribir uno nuevo para cambiarlo.
- Al desactivarlo, el PIN se elimina.
- El campo solo acepta dígitos y se limita a 6.
- El botón **Guardar cambios** aparece cuando hay cambios sin guardar.

Detalle completo en [Seguridad con PIN](./seguridad-pin.md).

## Guardado

`settings:set-settings` recibe:

```json
{
  "revenue": 30,
  "theme": "device",
  "lockPin": "123456"
}
```

- `lockPin` solo se envía si el usuario lo cambió.
- `null` elimina el PIN.
- Un PIN inválido (menos de 6 dígitos) se rechaza en el renderer y en el DTO.

Al guardar se muestra “Cambios guardados”.

## Persistencia

Los ajustes se guardan en la tabla `Settings`, fila `system-settings`. Al iniciar, el renderer consulta `settings:get-settings` y marca `settingsReady` cuando termina.

## Valores por defecto

| Ajuste   | Valor                   |
| -------- | ----------------------- |
| Tema     | `device`                |
| Ganancia | `30`                    |
| PIN      | Sin configurar (`NULL`) |

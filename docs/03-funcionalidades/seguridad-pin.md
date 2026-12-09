---
title: Seguridad con PIN
sidebar_position: 2
---

# Seguridad con PIN

La aplicación permite proteger el acceso a los módulos de gestión con un PIN de 6 dígitos. Cuando el bloqueo está activo, **Almacén**, **Ventas** y **Ajustes** solicitan el PIN. El **Panel principal** y el **Punto de venta** no lo solicitan.

## Configuración

El PIN se activa desde [Ajustes](./ajustes.md), en la tarjeta **Seguridad**:

- **Activar:** introduce un PIN de 6 dígitos y guarda.
- **Cambiar:** con el bloqueo activo, escribe un PIN nuevo (opcional) y guarda.
- **Desactivar:** apaga el interruptor y guarda.

El PIN se guarda como hash **bcrypt** (coste 12) en `Settings.lockPin`. Nunca se guarda en texto plano ni se envía al renderer.

## Verificación

La verificación se realiza en el **proceso principal** (Node.js):

- Canal: `settings:check-pin`
- Payload: `{ pin: string }` de 6 caracteres
- Respuesta: `boolean`

`SettingsService.checkPin` lee `Settings.lockPin`:

- Si no hay PIN configurado, devuelve `true`.
- Si hay PIN, usa `bcrypt.compareSync` mediante `Settings.verifyPin`.

## Bloqueo de módulos

`PinGate` envuelve las rutas:

| Módulo          | Ruta          | ¿Requiere PIN?           |
| --------------- | ------------- | ------------------------ |
| Panel principal | `/`           | **No** (solo licencia)   |
| Almacén         | `/warehouse`  | Sí                       |
| Ventas          | `/sales`      | Sí                       |
| Ajustes         | `/settings`   | Sí                       |
| Punto de venta  | `/pos`        | **No**                   |
| Activación      | `/activation` | No (depende de licencia) |

Cuando el PIN está activo:

1. Se muestra una pantalla “Módulo protegido”.
2. El usuario introduce el PIN.
3. Si es correcto, se marca `pinUnlocked` en el contexto de ajustes y se muestra el módulo.
4. El desbloqueo dura lo que dure la sesión de la aplicación.

El estado `pinUnlocked` es global, por lo que una vez verificado no se vuelve a pedir al navegar entre módulos.

## Comportamiento del formulario

- El campo solo acepta dígitos y se limita a 6 caracteres.
- El botón **Desbloquear** se habilita con 6 dígitos.
- Un PIN incorrecto muestra “PIN incorrecto” y limpia el campo.
- Si los ajustes aún no se cargaron, se muestra “Cargando…”.

## Recuperación

Si se olvida el PIN, no hay recuperación desde la interfaz. Como última opción, con la aplicación cerrada, se puede poner `lockPin = NULL` en la fila `system-settings` de la base de datos:

```sql
UPDATE Settings SET lockPin = NULL WHERE name = 'system-settings';
```

Esto desactiva el bloqueo. Debe hacerse con cuidado y sobre una copia de seguridad.

## Notas de seguridad

- La comprobación del PIN es responsabilidad del main; el renderer solo refleja el resultado.
- El gating de rutas vive en el renderer. Para un modelo de amenaza más estricto, se podría exigir un token de sesión en cada canal IPC.
- El PIN no cifra la base de datos; solo controla el acceso a la interfaz.
- No se aplica límite de intentos ni bloqueo temporal.

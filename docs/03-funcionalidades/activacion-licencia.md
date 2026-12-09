---
title: Activación y licencia
sidebar_position: 1
---

# Activación y licencia

BizInvento requiere una licencia activa para acceder a los módulos. La licencia se gestiona con `SecureService`, `SecureApp` y la tabla `SecureApp`.

## Estados

- **`expired`**: la licencia no está activa o venció. La app redirige a `/activation`.
- **`active`**: la licencia es válida. La app permite el acceso a los módulos (sujeto al PIN si está configurado).

`IsActive` protege las rutas principales y `NotActive` protege la pantalla de activación.

## Primera ejecución

1. `SecureService.ping()` crea la fila `application-info` si no existe.
2. Se genera una clave aleatoria de 6 caracteres hexadecimales, cifrada con AES (`crypto-js`) y hasheada con bcrypt.
3. La fecha de expiración inicial es la fecha actual, por lo que la licencia aparece vencida.
4. Se muestra la pantalla de activación con un código QR y el payload cifrado.

## Activación

En la pantalla de activación:

1. El usuario escanea el QR o copia el contenido.
2. Un dispositivo/soporte autorizado genera una clave de 6 caracteres.
3. El usuario introduce la clave con **Introducir código**.
4. `secure:active` compara la clave (en mayúsculas) contra `licenseHash` con bcrypt.
5. Si coincide:
   - Se limpian `licenseEncrypted` y `licenseHash`.
   - La expiración se extiende **30 días** desde la fecha actual (o desde la expiración existente si es futura).
   - El renderer actualiza el estado a `active` y navega a `/`.

Si la clave no coincide se muestra “La clave no es válida”.

## Latido y vencimiento

- El renderer llama `secure:status` al iniciar y `secure:ping` cada **120 segundos**.
- `ping` actualiza `lastPing`.
- Si `lastPing` es mayor que la fecha actual (reloj del sistema atrasado), se lanza `Inconsistencia de fechas`.
- Cuando la licencia vence, `status` devuelve `expired` y se regenera un nuevo par clave/hash para una nueva activación.
- `secure:expiration-warning` devuelve `true` si faltan **5 días o menos** para vencer; el renderer muestra un aviso.

## QR y clave

- `licenseEncrypted` es el payload que se muestra en el QR (`secure:get-qr-payload`).
- La clave de activación es un código de 6 caracteres.
- `secure:getKey` devuelve la clave descifrada; debe tratarse como dato sensible.

## Cerrar desde activación

La pantalla de activación permite cerrar la aplicación con `secure:app-exit`.

## Limitaciones conocidas

- La validación de licencia ocurre en el proceso principal, pero el estado de rutas se controla en el renderer.
- La clave de cifrado (`CIPHER_KEY`) está embebida en el código.
- La duración de 30 días y el aviso de 5 días están fijados en el código (`SecureApp`).

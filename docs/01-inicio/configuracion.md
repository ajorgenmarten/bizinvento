---
title: Configuración
sidebar_position: 4
---

# Configuración

## Variables de entorno

El archivo `src/main/configs/envs.ts` define la configuración del proceso principal:

```ts
export default {
  DB_PATH: app.isPackaged ? join(app.getPath('userData'), 'data.db') : 'data.db',
  CIPHER_KEY: 'B1zIn3nt0**.2026'
}
```

| Variable     | Descripción                                                                                   |
| ------------ | --------------------------------------------------------------------------------------------- |
| `DB_PATH`    | Ruta del archivo SQLite. En desarrollo es `./data.db`; empaquetado se usa `userData/data.db`. |
| `CIPHER_KEY` | Clave usada por `crypto-js` para cifrar la clave de licencia.                                 |

:::warning
`CIPHER_KEY` está embebida en el código. Para producción conviene gestionarla como secreto de compilación o derivarla de forma segura.
:::

## Ajustes del sistema

Los ajustes persistentes están en la tabla `Settings`, con una única fila `system-settings`:

| Campo     | Tipo   | Valor por defecto | Descripción                                                   |
| --------- | ------ | ----------------- | ------------------------------------------------------------- |
| `revenue` | `REAL` | `30`              | Porcentaje de ganancia sugerido.                              |
| `theme`   | `TEXT` | `device`          | Tema: `dark`, `light` o `device`.                             |
| `lockPin` | `TEXT` | `NULL`            | Hash bcrypt del PIN de 6 dígitos, o `NULL` si no hay bloqueo. |

La fila se crea con:

```sql
INSERT OR IGNORE INTO Settings VALUES ('system-settings', 30, 'device', NULL);
```

Los valores se editan desde la pantalla de [Ajustes](../03-funcionalidades/ajustes.md) y se guardan mediante `settings:set-settings`.

## Configuración de la ventana

En `src/main/index.ts`:

- Tamaño inicial: 1180 × 800.
- Tamaño mínimo: 900 × 620.
- Fondo: `#0e0e10`.
- Menú automático oculto.
- `sandbox: false` en `webPreferences`.
- Enlaces externos se abren con el navegador del sistema.

## Configuración de empaquetado

Ver [Compilación y distribución](./compilacion.md) y `electron-builder.yml`.

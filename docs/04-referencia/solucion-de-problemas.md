---
title: Solución de problemas
sidebar_position: 4
---

# Solución de problemas

## La app no arranca y falla `better-sqlite3` o `bcrypt`

Las dependencias nativas deben compilarse para la versión de Electron del proyecto.

```bash
npm run postinstall
# o
npx electron-rebuild
```

Verifica que tengas Python y herramientas de compilación instaladas.

## `NODE_MODULE_VERSION` mismatch

Síntoma: error indicando que el módulo fue compilado para otra versión de Node/Electron.

Solución: eliminar `node_modules`, reinstalar y reconstruir.

```bash
rm -rf node_modules
npm install
npm run postinstall
```

## `window.electron` es `undefined`

- Asegúrate de estar ejecutando la app con `npm run dev` o `npm start`, no el renderer aislado.
- Revisa `src/preload/index.ts` y `src/preload/index.d.ts`.
- El renderer debe cargarse con el preload configurado en `BrowserWindow`.

## Error de typecheck en `sales-copy.tsx` o `settings-copy.tsx`

Son borradores no usados. `tsconfig.web.json` ya los excluye. Si agregas nuevos borradores, exclúyelos o elimínalos.

## La licencia aparece vencida

- Es el estado inicial esperado en una instalación nueva.
- Activa con una clave válida desde `/activation`.
- Si aparece “Inconsistencia de fechas”, el reloj del sistema está atrasado respecto a `lastPing`. Corrige la fecha/hora.

## Olvidé el PIN

No hay recuperación desde la interfaz. Con la app cerrada y una copia de seguridad:

```sql
UPDATE Settings SET lockPin = NULL WHERE name = 'system-settings';
```

## “No hay registros de caché de que este producto se hubiese importado”

Ocurre al vender o descontar a cuenta de la casa un producto sin `ImportInformation`.

- Revisa que el producto se haya creado/importado desde Almacén.
- Si la base viene de datos antiguos, puede haber inconsistencias.
- Como mitigación, se puede crear un lote manualmente con el costo conocido.

## “No se encontraron todos los productos que se solicitan”

- Algún producto del carrito ya no existe o quedó sin stock.
- Refresca el POS y vuelve a intentar.

## “No hay suficiente presupuesto en la caja”

El retiro supera el saldo (`totalIn - totalOut`). Agrega presupuesto o reduce el importe.

## “Solo se pueden eliminar órdenes de venta”

La eliminación solo aplica a órdenes `export`. Las órdenes de importación, casa o reservadas no se eliminan desde Ventas.

## La base de datos de desarrollo está corrupta o quiero reiniciar

Con la app cerrada:

```bash
rm -f data.db data.db-wal data.db-shm
npm run dev
```

Se recreará el esquema y la fila de ajustes por defecto. Se perderán los datos.

## ¿Dónde está la base de datos en producción?

En `app.getPath('userData')/data.db`:

- Windows: `%APPDATA%/<productName>/data.db`
- macOS: `~/Library/Application Support/<productName>/data.db`
- Linux: `~/.config/<productName>/data.db`

## La app compilada no encuentra recursos

Revisa `asarUnpack` en `electron-builder.yml` y la ruta de `resources/icon.png`. Los recursos deben estar disponibles fuera del ASAR si se acceden por ruta.

## Warnings de npm sobre `electron_mirror`

Son advertencias de configuración obsoleta en `.npmrc`; no impiden el desarrollo. Se pueden limpiar migrando a las claves actuales de npm.

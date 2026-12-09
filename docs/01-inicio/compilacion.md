---
title: Compilación y distribución
sidebar_position: 3
---

# Compilación y distribución

## Compilar

```bash
npm run build
```

Este comando primero ejecuta el typecheck y luego `electron-vite build`. El resultado se escribe en `out/`:

```text
out/
├── main/index.js
├── preload/index.js
└── renderer/
    ├── index.html
    └── assets/…
```

## Documentación

El sitio de documentación se compila por separado y no se incluye en la aplicación:

```bash
npm run docs:build
```

El resultado queda en `website/build`. Consulta [Sitio de documentación](../README.md#sitio-de-documentación-docusaurus).

## Empaquetar

| Plataforma     | Comando                | Salida                |
| -------------- | ---------------------- | --------------------- |
| Windows        | `npm run build:win`    | Instalador NSIS       |
| macOS          | `npm run build:mac`    | DMG                   |
| Linux          | `npm run build:linux`  | AppImage, snap y deb  |
| Sin instalador | `npm run build:unpack` | Carpeta de aplicación |

La configuración de empaquetado está en `electron-builder.yml`:

- `appId`: `com.electron.app` (pendiente de personalizar).
- `productName`: `bizinvento`.
- Recursos en `build/` (iconos, entitlements de macOS).
- `resources/**` se desempaqueta del ASAR.
- `npmRebuild: false`; las dependencias nativas se preparan en `postinstall`.

## Actualizaciones

`electron-updater` está instalado y `publish` apunta a una URL genérica de ejemplo:

```yaml
publish:
  provider: generic
  url: https://example.com/auto-updates
```

Antes de distribuir, cambia esa URL por la del servidor real de actualizaciones y configura la firma de código si aplica.

## Notas por plataforma

- **Windows:** el instalador usa NSIS y crea acceso directo en el escritorio.
- **macOS:** `notarize: false`; para distribución pública se debe configurar notarización.
- **Linux:** se generan AppImage, snap y deb. El mantenedor y la categoría son valores de ejemplo.

## Icono y marca

El icono de Linux se importa desde `resources/icon.png`. Revisa también `build/` para los iconos de Windows/macOS y los entitlements de macOS.

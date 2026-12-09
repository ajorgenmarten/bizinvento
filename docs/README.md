---
title: BizInvento
sidebar_position: 0
slug: /
---

# BizInvento

BizInvento es una aplicación de escritorio para la gestión de inventario, punto de venta, ventas y presupuesto de caja. Está construida con **Electron**, **React**, **TypeScript** y **SQLite**, y funciona sin conexión a internet.

Esta carpeta contiene la documentación del proyecto en formato Markdown. Las secciones **1 a 4** están dirigidas al equipo técnico; la sección **5** es el **manual de usuario** para el cliente final.

La documentación está pensada para poder publicarse con **Docusaurus**, **VitePress**, **MkDocs**, **Docsify** o cualquier herramienta que consuma Markdown. Cada documento incluye frontmatter (`title`, `sidebar_position`) para facilitar la generación de menús. El repositorio incluye un sitio Docusaurus en `website/` que consume directamente esta carpeta.

## Contenido

### 1. Inicio

- [Instalación](./01-inicio/instalacion.md): requisitos, instalación de dependencias y primer arranque.
- [Desarrollo](./01-inicio/desarrollo.md): scripts, convenciones y estructura del código.
- [Compilación y distribución](./01-inicio/compilacion.md): generación de binarios para Windows, macOS y Linux.
- [Configuración](./01-inicio/configuracion.md): variables, rutas, base de datos y valores por defecto.

### 2. Arquitectura

- [Visión general](./02-arquitectura/vision-general.md): capas y comunicación entre procesos.
- [Proceso principal](./02-arquitectura/proceso-principal.md): arranque, inyección de dependencias, controladores y servicios.
- [Renderer](./02-arquitectura/renderer.md): rutas, contextos, componentes y formularios.
- [API IPC](./02-arquitectura/ipc-api.md): canales disponibles entre renderer y main.
- [Modelo de datos](./02-arquitectura/modelo-de-datos.md): entidades y relaciones principales.

### 3. Funcionalidades

- [Activación y licencia](./03-funcionalidades/activacion-licencia.md)
- [Seguridad con PIN](./03-funcionalidades/seguridad-pin.md)
- [Panel principal](./03-funcionalidades/panel-principal.md)
- [Almacén](./03-funcionalidades/almacen.md)
- [Punto de venta (POS)](./03-funcionalidades/punto-de-venta.md)
- [Ventas](./03-funcionalidades/ventas.md)
- [Presupuesto de caja](./03-funcionalidades/presupuesto.md)
- [Ajustes](./03-funcionalidades/ajustes.md)

### 4. Referencia

- [Esquema de base de datos](./04-referencia/esquema-bd.md)
- [Reglas de negocio](./04-referencia/reglas-de-negocio.md)
- [Glosario](./04-referencia/glosario.md)
- [Solución de problemas](./04-referencia/solucion-de-problemas.md)
- [Roadmap](./04-referencia/roadmap.md)

### 5. Manual de usuario

Guía práctica para el cliente final, sin conocimientos técnicos:

- [Bienvenido a BizInvento](./05-manual-usuario/README.md)
- [Primeros pasos](./05-manual-usuario/01-primeros-pasos.md)
- [Panel principal](./05-manual-usuario/02-panel-principal.md)
- [Almacén](./05-manual-usuario/03-almacen.md)
- [Punto de venta](./05-manual-usuario/04-punto-de-venta.md)
- [Ventas](./05-manual-usuario/05-ventas.md)
- [Presupuesto de caja](./05-manual-usuario/06-presupuesto.md)
- [Ajustes](./05-manual-usuario/07-ajustes.md)
- [Preguntas frecuentes](./05-manual-usuario/08-preguntas-frecuentes.md)
- [Guía rápida diaria](./05-manual-usuario/09-guia-rapida.md)

## Stack tecnológico

| Área                            | Tecnología                              |
| ------------------------------- | --------------------------------------- |
| Runtime de escritorio           | Electron 39                             |
| Bundler                         | electron-vite 5 / Vite 7                |
| UI                              | React 19 + TypeScript                   |
| Estilos                         | Tailwind CSS 4 + shadcn/ui (Base UI)    |
| Enrutado                        | React Router 8 (`HashRouter`)           |
| Formularios                     | React Hook Form + Zod                   |
| Base de datos                   | SQLite mediante `better-sqlite3`        |
| Inyección de dependencias / IPC | `electron-injector`                     |
| Validación en main              | `class-validator` + `class-transformer` |
| Licencias                       | `crypto-js` + `bcrypt`                  |
| Actualizaciones                 | `electron-updater`                      |

## Sitio de documentación (Docusaurus)

La carpeta `website/` contiene un sitio Docusaurus que consume esta carpeta `docs/` mediante `docs.path: '../docs'`. Docusaurus está declarado en `devDependencies`, por lo que **no forma parte del empaquetado de la aplicación de escritorio**.

```bash
pnpm docs:dev       # servidor de desarrollo en http://localhost:3000
pnpm docs:build     # genera el sitio estático en website/build
pnpm docs:serve     # sirve el sitio ya construido
pnpm docs:clear     # limpia la caché de Docusaurus
pnpm docs:typecheck # verifica los tipos del sitio
```

La configuración está en `website/docusaurus.config.ts` y el sidebar en `website/sidebars.ts`, que usa autogeneración a partir de las carpetas. Los archivos `_category_.json` definen la etiqueta y la posición de cada sección.

El contenido sigue siendo Markdown portable: la numeración de carpetas (`01-inicio`, `02-arquitectura`, …) y el frontmatter (`title`, `sidebar_position`) permiten ordenarlo también con VitePress, MkDocs, Docsify u otra herramienta.

Para publicar el sitio, ajusta `url`, `baseUrl`, `organizationName` y `projectName` en `website/docusaurus.config.ts`. El resultado de `pnpm docs:build` es un sitio estático que puede alojarse en GitHub Pages, Netlify o cualquier servidor de archivos.

## Estado del proyecto

- Versión de la aplicación: **1.0.0**
- Autor registrado en `package.json`: `example.com` (pendiente de personalizar).
- Licencia: no definida en el repositorio.

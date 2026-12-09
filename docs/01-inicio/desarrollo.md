---
title: Desarrollo
sidebar_position: 2
---

# Desarrollo

## Scripts disponibles

| Script                   | Descripción                                                      |
| ------------------------ | ---------------------------------------------------------------- |
| `npm run dev`            | Ejecuta la app en modo desarrollo con HMR.                       |
| `npm start`              | Previsualiza la compilación de producción.                       |
| `npm run build`          | Ejecuta `typecheck` y compila main, preload y renderer.          |
| `npm run build:win`      | Compila y empaqueta para Windows.                                |
| `npm run build:mac`      | Compila y empaqueta para macOS.                                  |
| `npm run build:linux`    | Compila y empaqueta para Linux.                                  |
| `npm run build:unpack`   | Empaqueta sin instalador (`electron-builder --dir`).             |
| `npm run typecheck`      | Typecheck de Node y del renderer.                                |
| `npm run typecheck:node` | Typecheck del proceso principal y preload.                       |
| `npm run typecheck:web`  | Typecheck del renderer.                                          |
| `npm run lint`           | ESLint sobre todo el proyecto.                                   |
| `npm run format`         | Prettier sobre todo el proyecto.                                 |
| `npm run docs:dev`       | Servidor de desarrollo de Docusaurus en `http://localhost:3000`. |
| `npm run docs:build`     | Genera el sitio de documentación en `website/build`.             |
| `npm run docs:serve`     | Sirve el sitio de documentación ya construido.                   |
| `npm run docs:clear`     | Limpia la caché de Docusaurus.                                   |
| `npm run docs:typecheck` | Typecheck del sitio de documentación.                            |
| `npm run postinstall`    | Recompila dependencias nativas para Electron.                    |

## Estructura del código

```text
docs/                      Documentación en Markdown
website/                   Sitio Docusaurus (solo desarrollo)
src/
├── main/                  Proceso principal (Node.js)
│   ├── app/
│   │   ├── controllers/   Exposición de canales IPC
│   │   ├── services/      Lógica de negocio
│   │   ├── repositories/  Acceso a SQLite
│   │   ├── dtos/          Validación de payloads
│   │   └── types/         Interfaces y clases de dominio
│   ├── commons/
│   │   ├── filters/       Filtro global de errores de validación
│   │   ├── helpers/       Utilidades (slug)
│   │   ├── services/      SQLite y criptografía
│   │   └── sql/           Esquema de base de datos
│   ├── configs/           Variables de entorno
│   └── index.ts           Punto de entrada y bootstrap
├── preload/               Puente seguro con el renderer
└── renderer/
    └── src/
        ├── pages/         Vistas por módulo
        ├── contexts/      Estado global (licencia, ajustes, filtros)
        ├── components/    UI común y componentes shadcn
        ├── lib/           Utilidades de formato y clases
        └── assets/        CSS y recursos
```

## Alias de importación

| Alias         | Ruta                 |
| ------------- | -------------------- |
| `@/*`         | `src/*`              |
| `@renderer/*` | `src/renderer/src/*` |

Están definidos en `electron.vite.config.ts` y en los `tsconfig`.

## Convenciones

- **Main:** controlador → servicio → repositorio → SQLite. Los controladores no contienen lógica de negocio.
- **DTOs:** cada payload IPC con datos de entrada tiene su clase en `src/main/app/dtos` y usa decoradores de `class-validator`.
- **Errores:** los servicios lanzan `Error` con mensajes en español; `DtoFilter` transforma errores de validación en `{ message }`.
- **Renderer:** las llamadas IPC se hacen con `window.electron.ipcRenderer.invoke(...)`; los errores se muestran con `react-toastify`.
- **Formularios:** React Hook Form + Zod, con mensajes en español.
- **Estilos:** Tailwind CSS y componentes de `src/renderer/src/components/ui` (shadcn/Base UI). No se usan CSS modules.
- **Nombres:** componentes en PascalCase, hooks con prefijo `use`, archivos de utilidades en kebab-case.

## Typecheck y lint

```bash
npm run typecheck
npm run lint
```

Nota: `tsconfig.web.json` excluye `src/renderer/src/pages/sales/sales-copy.tsx` y `src/renderer/src/pages/settings/settings-copy.tsx`, que son borradores no usados por la aplicación.

## Recarga en caliente

electron-vite recarga el renderer y reinicia el proceso principal según sea necesario. La base de datos de desarrollo (`data.db`) persiste entre reinicios.

---
title: Instalación
sidebar_position: 1
---

# Instalación

## Requisitos

- **Node.js 20 o superior** (recomendado 22 LTS).
- **npm** o **pnpm**. El repositorio incluye `pnpm-lock.yaml`, por lo que pnpm es la opción natural.
- **Python** y herramientas de compilación del sistema para compilar dependencias nativas (`better-sqlite3`, `bcrypt`).
- Windows, macOS o Linux de escritorio.

En Debian/Ubuntu puede ser necesario instalar:

```bash
sudo apt install build-essential python3
```

En Windows se recomiendan las Build Tools de Visual Studio con el workload “Desktop development with C++”.

## Obtener el código

```bash
git clone <url-del-repositorio>
cd bizinvento
```

## Instalar dependencias

Con pnpm:

```bash
pnpm install
```

Con npm:

```bash
npm install
```

El script `postinstall` ejecuta `electron-builder install-app-deps`, que recompila las dependencias nativas para la versión de Electron del proyecto.

## Base de datos

En desarrollo, la aplicación usa el archivo `data.db` ubicado en la raíz del proyecto. Se crea automáticamente al arrancar con las tablas necesarias. El archivo está ignorado por Git (`data.db*`).

En producción, la base de datos se guarda en la carpeta de datos de usuario de la aplicación (`app.getPath('userData')`).

## Primer arranque

```bash
pnpm dev
```

Esto inicia electron-vite, compila el proceso principal y el renderer, y abre la ventana de Electron con recarga en caliente.

En el primer arranque la licencia estará vencida y se mostrará la pantalla de activación. Consulta [Activación y licencia](../03-funcionalidades/activacion-licencia.md).

## Verificación del entorno

```bash
npm run typecheck
npm run lint
```

Si `better-sqlite3` o `bcrypt` fallan al cargar, vuelve a ejecutar la instalación o `npx electron-rebuild`.

## Documentación

El sitio Docusaurus se instala junto con las dependencias de desarrollo (no se incluye en el empaquetado de la aplicación):

```bash
pnpm docs:dev
```

Se abre en `http://localhost:3000`. Para generar el sitio estático:

```bash
pnpm docs:build
```

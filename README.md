# bizinvento

An Electron application with React and TypeScript

## Recommended IDE Setup

- [VSCode](https://code.visualstudio.com/) + [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) + [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

## Project Setup

### Install

```bash
$ pnpm install
```

### Development

```bash
$ pnpm dev
```

### Build

```bash
# For windows
$ pnpm build:win

# For macOS
$ pnpm build:mac

# For Linux
$ pnpm build:linux
```

## Documentation

The documentation lives in `docs/` as portable Markdown and is published with Docusaurus from `website/`. Docusaurus is installed as a development dependency only, so it is not included in the packaged application.

```bash
# Start the docs dev server at http://localhost:3000
$ pnpm docs:dev

# Build the static site into website/build
$ pnpm docs:build
```

See `docs/README.md` for the full documentation index. The `docs/05-manual-usuario/` section is a non-technical user manual for the end customer.

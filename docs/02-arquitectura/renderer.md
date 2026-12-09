---
title: Renderer
sidebar_position: 3
---

# Renderer (React)

## Entrada y providers

`src/renderer/src/main.tsx` monta:

```tsx
<StrictMode>
  <SettingsProvider>
    <App />
    <ToastContainer ... />
  </SettingsProvider>
</StrictMode>
```

`App.tsx` envuelve las rutas con `SecureProvider` y usa `HashRouter` (necesario para archivos locales en Electron).

## Rutas

| Ruta          | Componente   | Protecciones                     |
| ------------- | ------------ | -------------------------------- |
| `/`           | `Home`       | Licencia activa (**sin PIN**)    |
| `/activation` | `Activation` | Solo si la licencia está vencida |
| `/warehouse`  | `Warehouse`  | Licencia activa + PIN            |
| `/pos`        | `POS`        | Licencia activa (**sin PIN**)    |
| `/sales`      | `Sales`      | Licencia activa + PIN            |
| `/settings`   | `Settings`   | Licencia activa + PIN            |

`IsActive` redirige a `/activation` si la licencia no está activa. `NotActive` redirige a `/` si ya está activa. `PinGate` bloquea los módulos protegidos hasta verificar el PIN.

## Contextos

### `SecureProvider`

Gestiona la licencia:

- `status`: `active` o `expired`.
- `qrPayload`: contenido del QR de activación.
- `activeLicense(key)`: activa la licencia.
- Consulta el estado al iniciar, obtiene el QR y programa un `ping` cada 120 segundos.

### `SettingsProvider`

Gestiona ajustes y bloqueo:

- `theme`, `revenue`, `saved`, `isLocked`, `lockPin`.
- `settingsReady`: indica que los ajustes se cargaron.
- `pinUnlocked`: PIN verificado en la sesión.
- `verifyPin(pin)`: verifica contra main.
- `lockSession()`: vuelve a bloquear la sesión.

### `FilterProductsProvider`

Compartido por Almacén y POS. Mantiene búsqueda, página y resultados de productos, con debounce de 250 ms.

## Componentes comunes

- `Layout`: cabecera + título/descripción + contenido.
- `AppHeader`: navegación principal y estado de licencia.
- `Brand`: logo y enlace al inicio.
- `PinGate`: pantalla de PIN.
- `Pagination`: paginación reutilizable.
- `FormError`: mensajes de React Hook Form.

## UI

Los componentes de `components/ui` son shadcn/ui sobre Base UI. Los iconos son de `lucide-react`. Los estilos usan Tailwind CSS 4 con variables CSS definidas en `assets/main.css`.

## Formularios y validación

- React Hook Form + `zodResolver`.
- Esquemas Zod por formulario (por ejemplo `useAddProduct`, `useAddMoreProductModal`, `useEditProductModal`).
- Los formularios calculan el precio sugerido a partir del costo de importación y el porcentaje de ganancia configurado.

## Formato

`src/renderer/src/lib/format.ts` centraliza:

- `formatNumber`: números con separadores `es-ES`.
- `formatMoney`: importes con `$CUP`.
- `formatMoneyExact`: dos decimales fijos.

## Manejo de errores

Las llamadas IPC usan `.catch(...)` y `toast.error(...)`. Los errores de validación del main llegan como `{ message }`.

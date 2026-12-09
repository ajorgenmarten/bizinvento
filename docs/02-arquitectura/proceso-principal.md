---
title: Proceso principal
sidebar_position: 2
---

# Proceso principal (Main)

## Punto de entrada

`src/main/index.ts` hace lo siguiente:

1. Espera `app.whenReady()`.
2. Configura el App User Model ID y los atajos de ventana.
3. Crea la aplicación de `electron-injector` con providers y controllers.
4. Registra el filtro global `DtoFilter`.
5. Ejecuta `application.bootstrap()`.
6. Crea la `BrowserWindow`.
7. Gestiona `activate` (macOS) y `window-all-closed`.

## Inyección de dependencias

`electron-injector` resuelve constructores automáticamente. Los providers registrados son:

```ts
providers: [
  SQLite,
  CryptoService,
  SecureService,
  SecureAppRepository,
  WarehouseService,
  WarehouseRepository,
  PosService,
  PosRepository,
  SettingsService,
  SettingsRepository,
  BudgetMovementService,
  BudgetMovementRepository,
  SalesService,
  SalesRepository
]
```

Controllers registrados:

```ts
controllers: [
  AppController,
  SecureController,
  WarehouseController,
  PosController,
  SettingsController,
  SalesController,
  BudgetMovementController
]
```

## Controladores

Un controlador declara un prefijo y canales:

```ts
@Controller('warehouse')
export default class WarehouseController {
  constructor(private readonly WarehouseService: WarehouseService) {}

  @OnInvoke('get-stats')
  getStats(): GetStatsOutput {
    return this.WarehouseService.getStats()
  }
}
```

Esto expone `warehouse:get-stats` como `invoke`.

- `@OnInvoke('nombre')` → `ipcRenderer.invoke('prefijo:nombre', payload)`.
- `@OnSend('nombre')` → `ipcRenderer.send('prefijo:nombre', payload)`.
- `@Payload()` extrae y valida el payload con el DTO indicado.

## Servicios y repositorios

- Los servicios reciben repositorios por constructor y contienen reglas de negocio.
- Los repositorios encapsulan SQL y transacciones.
- Las operaciones multi-tabla usan `this.SQLite.transaction(fn)`.

## Base de datos

`src/main/commons/services/db.ts`:

- Abre `better-sqlite3` en `envs.DB_PATH`.
- Activa `journal_mode=WAL` y `foreign_keys=ON`.
- Ejecuta el script de creación de tablas (`src/main/commons/sql/create-tables.sql` y una copia embebida).
- Expone `prepare`, `transaction`, `exec` y `db`.

## Validación y errores

- Los DTOs usan decoradores de `class-validator`.
- `DtoFilter` captura `DataValidationError` y devuelve `{ message }` con el primer mensaje.
- Los errores de negocio se lanzan como `Error` y llegan al renderer como promesa rechazada.

## Cómo agregar una funcionalidad

1. Crea las interfaces/clases necesarias en `types`.
2. Crea el DTO de entrada en `dtos/<dominio>/`.
3. Implementa el repositorio con SQL y transacciones.
4. Implementa el servicio con las reglas de negocio.
5. Crea el controlador y expón los canales.
6. Registra provider y controller en `src/main/index.ts`.
7. Consume el canal desde el renderer.
8. Agrega documentación en esta carpeta.

## Seguridad

- La licencia se gestiona en `SecureService`/`SecureApp`.
- El PIN se verifica en main con bcrypt (`SettingsService.checkPin`).
- El renderer nunca recibe el hash del PIN ni la clave de licencia en claro salvo el payload QR necesario para activación.

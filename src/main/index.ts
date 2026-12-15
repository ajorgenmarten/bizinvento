import { app, shell, BrowserWindow } from 'electron'
import { Application } from 'electron-injector'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import AppController from './app/controllers/app.controller'
import SQLite from './commons/services/db'
import CryptoService from './commons/services/crypto'
import SecureController from './app/controllers/secure.controller'
import SecureService from './app/services/secure.service'
import DtoFilter from './commons/filters/dto'
import SecureAppRepository from './app/repositories/secure'
import WarehouseController from './app/controllers/warehouse.controller'
import WarehouseService from './app/services/warehouse.service'
import WarehouseRepository from './app/repositories/warehouse'
import PosController from './app/controllers/pos.controller'
import PosRepository from './app/repositories/pos'
import PosService from './app/services/pos.service'
import SettingsService from './app/services/settings.service'
import SettingsRepository from './app/repositories/settings'
import SettingsController from './app/controllers/settings.controller'
import BudgetMovementService from './app/services/budget-movement.service'
import BudgetMovementRepository from './app/repositories/budget-movement'
import SalesController from './app/controllers/sales.controller'
import SalesService from './app/services/sales.service'
import SalesRepository from './app/repositories/sales'
import BudgetMovementController from './app/controllers/budget.controller'
import ReportsController from './app/controllers/reports.controller'
import ReportsService from './app/services/reports.service'
import ReportsRepository from './app/repositories/reports'

function createWindow(): void {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1180,
    height: 800,
    minWidth: 900,
    minHeight: 620,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#0e0e10',
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  const application = Application.create({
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
      SalesRepository,
      ReportsService,
      ReportsRepository
    ],
    controllers: [
      AppController,
      SecureController,
      WarehouseController,
      PosController,
      SettingsController,
      SalesController,
      BudgetMovementController,
      ReportsController
    ]
  })

  application.useGlobalFilters(DtoFilter)

  application.bootstrap()

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.

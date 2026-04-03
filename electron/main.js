import { app, BrowserWindow, shell, ipcMain, Menu } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';
import OpenClawManager from './openclaw-manager.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isDev = !app.isPackaged;
let mainWindow = null;
let openClawManager = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 1200,
    minHeight: 800,
    title: '一人公司',
    icon: path.join(__dirname, '../public/favicon.ico'),
    frame: false,
    resizable: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      webSecurity: false, // 开发环境禁用 CORS
    },
    show: false,
    backgroundColor: '#0f0f0f',
  });

  mainWindow.on('maximize', () => {
    mainWindow.webContents.send('window-maximized');
  });
  mainWindow.on('unmaximize', () => {
    mainWindow.webContents.send('window-unmaximized');
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:5174');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    if (isDev) mainWindow.webContents.openDevTools();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(async () => {
  Menu.setApplicationMenu(null);
  createWindow();

  openClawManager = new OpenClawManager(app.getPath('userData'), isDev);
  try {
    await openClawManager.start();
    console.log('OpenClaw 启动流程完成');
  } catch (err) {
    console.error('OpenClaw 启动失败:', err);
  }

  openClawManager.on('log', (msg) => {
    if (mainWindow) mainWindow.webContents.send('ai-engine-log', msg);
  });
  openClawManager.on('started', () => {
    if (mainWindow) mainWindow.webContents.send('ai-engine-status', 'running');
  });
  openClawManager.on('stopped', () => {
    if (mainWindow) mainWindow.webContents.send('ai-engine-status', 'stopped');
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (openClawManager) openClawManager.stop();
  if (process.platform !== 'darwin') app.quit();
});

// 窗口控制 IPC
ipcMain.on('window-minimize', () => mainWindow?.minimize());
ipcMain.on('window-maximize', () => {
  if (mainWindow) {
    if (mainWindow.isMaximized()) mainWindow.unmaximize();
    else mainWindow.maximize();
  }
});
ipcMain.on('window-close', () => mainWindow?.close());
ipcMain.handle('window-is-maximized', () => mainWindow?.isMaximized() || false);
ipcMain.on('window-set-resizable', (_, resizable) => mainWindow?.setResizable(resizable));

// AI Engine IPC
ipcMain.handle('ai-engine-start', () => openClawManager?.start());
ipcMain.handle('ai-engine-stop', () => openClawManager?.stop());
ipcMain.handle('ai-engine-restart', () => openClawManager?.restart());
ipcMain.handle('ai-engine-status', () => openClawManager?.getStatus());
ipcMain.handle('ai-engine-set-apikey', (_, provider, key) => openClawManager?.setApiKey(provider, key));

ipcMain.handle('sync-models', async (_, models) => {
  if (!openClawManager) return { success: false };
  const configDir = openClawManager.configDir;
  const configPath = path.join(configDir, 'openclaw.json');
  let config = {};
  try {
    const content = await fs.readFile(configPath, 'utf8');
    config = JSON.parse(content);
  } catch (e) {}
  const modelsObj = {};
  for (const m of models) {
    modelsObj[m.model] = { provider: m.provider, apiKey: m.apiKey };
    if (m.baseUrl) modelsObj[m.model].baseUrl = m.baseUrl;
  }
  config.models = modelsObj;
  await fs.writeFile(configPath, JSON.stringify(config, null, 2));
  await openClawManager.restart();
  return { success: true };
});

process.on('uncaughtException', (error) => console.error('未捕获的异常:', error));
process.on('unhandledRejection', (reason) => console.error('未处理的Promise拒绝:', reason));
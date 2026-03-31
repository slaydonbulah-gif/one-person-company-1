import pkg from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const { app, BrowserWindow, Menu, shell } = pkg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 环境变量
const isDev = process.env.NODE_ENV === 'development';
const isProd = !isDev;

// 主窗口引用
let mainWindow = null;

// 创建主窗口
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: '一人公司',
    icon: path.join(__dirname, '../public/favicon.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      devTools: isDev,
    },
    show: false, // 先隐藏，等加载完成再显示
    frame: true,
    titleBarStyle: 'default',
    backgroundColor: '#f0f2f5',
  });

  // 开发模式：加载Vite开发服务器
  if (isDev) {
    const viteDevServerUrl = 'http://localhost:5173';
    mainWindow.loadURL(viteDevServerUrl);
    
    // 打开开发者工具
    mainWindow.webContents.openDevTools();
  } else {
    // 生产模式：加载构建好的文件
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  // 窗口加载完成后显示
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    
    // 开发模式下自动打开开发者工具
    if (isDev) {
      mainWindow.webContents.openDevTools();
    }
  });

  // 处理外部链接（在新窗口中打开）
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    // 允许打开外部链接
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  // 窗口关闭事件
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// 创建应用菜单
function createMenu() {
  const template = [
    {
      label: '文件',
      submenu: [
        {
          label: '新建工作流',
          accelerator: 'CmdOrCtrl+N',
          click: () => {
            if (mainWindow) {
              mainWindow.webContents.send('menu-new-workflow');
            }
          },
        },
        { type: 'separator' },
        {
          label: '退出',
          accelerator: 'CmdOrCtrl+Q',
          role: 'quit',
        },
      ],
    },
    {
      label: '编辑',
      submenu: [
        { label: '撤销', accelerator: 'CmdOrCtrl+Z', role: 'undo' },
        { label: '重做', accelerator: 'Shift+CmdOrCtrl+Z', role: 'redo' },
        { type: 'separator' },
        { label: '剪切', accelerator: 'CmdOrCtrl+X', role: 'cut' },
        { label: '复制', accelerator: 'CmdOrCtrl+C', role: 'copy' },
        { label: '粘贴', accelerator: 'CmdOrCtrl+V', role: 'paste' },
        { label: '全选', accelerator: 'CmdOrCtrl+A', role: 'selectAll' },
      ],
    },
    {
      label: '视图',
      submenu: [
        { label: '重新加载', accelerator: 'CmdOrCtrl+R', role: 'reload' },
        { label: '强制重新加载', accelerator: 'Shift+CmdOrCtrl+R', role: 'forceReload' },
        { type: 'separator' },
        { label: '开发者工具', accelerator: 'CmdOrCtrl+Shift+I', role: 'toggleDevTools' },
        { type: 'separator' },
        { label: '重置缩放', accelerator: 'CmdOrCtrl+0', role: 'resetZoom' },
        { label: '放大', accelerator: 'CmdOrCtrl+=', role: 'zoomIn' },
        { label: '缩小', accelerator: 'CmdOrCtrl+-', role: 'zoomOut' },
        { type: 'separator' },
        { label: '切换全屏', accelerator: 'F11', role: 'togglefullscreen' },
      ],
    },
    {
      label: '窗口',
      submenu: [
        { label: '最小化', accelerator: 'CmdOrCtrl+M', role: 'minimize' },
        { label: '关闭', accelerator: 'CmdOrCtrl+W', role: 'close' },
      ],
    },
    {
      label: '帮助',
      submenu: [
        {
          label: '关于一人公司',
          click: () => {
            if (mainWindow) {
              mainWindow.webContents.send('menu-about');
            }
          },
        },
        {
          label: '查看文档',
          click: () => {
            shell.openExternal('https://docs.yirencompany.com');
          },
        },
        { type: 'separator' },
        {
          label: '报告问题',
          click: () => {
            shell.openExternal('https://github.com/yourusername/one-person-company/issues');
          },
        },
      ],
    },
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

// 创建预加载脚本文件（如果不存在）
async function ensurePreloadScript() {
  const fs = await import('fs');
  const preloadPath = path.join(__dirname, 'preload.js');
  
  if (!fs.existsSync(preloadPath)) {
    fs.writeFileSync(preloadPath, `
// 预加载脚本
// 在这里暴露安全的API给渲染进程

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // 示例API
  onMenuNewWorkflow: (callback) => ipcRenderer.on('menu-new-workflow', callback),
  onMenuAbout: (callback) => ipcRenderer.on('menu-about', callback),
  
  // 发送消息到主进程
  sendToMain: (channel, data) => {
    const validChannels = ['open-external', 'save-data', 'load-data'];
    if (validChannels.includes(channel)) {
      ipcRenderer.send(channel, data);
    }
  },
  
  // 接收消息从主进程
  receiveFromMain: (channel, callback) => {
    const validChannels = ['data-loaded', 'external-opened'];
    if (validChannels.includes(channel)) {
      ipcRenderer.on(channel, (event, ...args) => callback(...args));
    }
  },
});
    `);
  }
}

// Electron应用准备就绪
app.whenReady().then(async () => {
  // 确保预加载脚本存在
  await ensurePreloadScript();
  
  // 创建窗口
  createWindow();
  
  // 注释掉创建应用菜单 - 根据用户要求去掉顶部文件窗口视图
  // createMenu();
  
  // macOS特殊情况：应用激活时如果没有窗口则创建新窗口
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// 所有窗口关闭时退出应用（macOS除外）
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// 处理应用异常
process.on('uncaughtException', (error) => {
  console.error('未捕获的异常:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('未处理的Promise拒绝:', reason);
});
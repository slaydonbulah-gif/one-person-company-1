const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  onMenuNewWorkflow: (callback) => ipcRenderer.on('menu-new-workflow', callback),
  onMenuAbout: (callback) => ipcRenderer.on('menu-about', callback),
  sendToMain: (channel, data) => {
    const validChannels = ['open-external', 'save-data', 'load-data'];
    if (validChannels.includes(channel)) ipcRenderer.send(channel, data);
  },
  receiveFromMain: (channel, callback) => {
    const validChannels = ['data-loaded', 'external-opened'];
    if (validChannels.includes(channel)) ipcRenderer.on(channel, (event, ...args) => callback(...args));
  },
  // 新增：发送 AI 消息（通过主进程的 WebSocket 客户端）
  sendAIMessage: (message) => ipcRenderer.invoke('send-ai-message', message),
  // 流式 AI 消息 API
  sendAIMessageStream: (messageId, content, sessionKey) => ipcRenderer.invoke('send-ai-message-stream', { messageId, content, sessionKey }),
  onAIStreamEvent: (callback) => ipcRenderer.on('ai-stream-event', (_, event) => callback(event)),
  offAIStreamEvent: (callback) => ipcRenderer.removeListener('ai-stream-event', callback),
});

contextBridge.exposeInMainWorld('aiEngineAPI', {
  start: () => ipcRenderer.invoke('ai-engine-start'),
  stop: () => ipcRenderer.invoke('ai-engine-stop'),
  restart: () => ipcRenderer.invoke('ai-engine-restart'),
  getStatus: () => ipcRenderer.invoke('ai-engine-status'),
  setApiKey: (provider, key) => ipcRenderer.invoke('ai-engine-set-apikey', provider, key),
  syncModels: (models) => ipcRenderer.invoke('sync-models', models),
  onLog: (callback) => ipcRenderer.on('ai-engine-log', (_, msg) => callback(msg)),
  onStatus: (callback) => ipcRenderer.on('ai-engine-status', (_, status) => callback(status)),
});

contextBridge.exposeInMainWorld('windowControls', {
  minimize: () => ipcRenderer.send('window-minimize'),
  maximize: () => ipcRenderer.send('window-maximize'),
  close: () => ipcRenderer.send('window-close'),
  setResizable: (resizable) => ipcRenderer.send('window-set-resizable', resizable),
  isMaximized: () => ipcRenderer.invoke('window-is-maximized'),
  onMaximized: (callback) => ipcRenderer.on('window-maximized', () => callback(true)),
  onUnmaximized: (callback) => ipcRenderer.on('window-unmaximized', () => callback(false)),
});
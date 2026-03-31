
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
    
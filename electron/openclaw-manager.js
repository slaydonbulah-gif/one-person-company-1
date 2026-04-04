import { spawn, exec } from 'child_process';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class OpenClawManager {
  constructor(userDataPath, isDev = false) {
    // 项目根目录（electron 目录的上一级）
    this.projectRoot = path.resolve(__dirname, '..');
    if (isDev) {
      this.resourcesPath = path.join(this.projectRoot, 'resources');
    } else {
      this.resourcesPath = process.resourcesPath;
    }

    this.nodePath = path.join(this.resourcesPath, 'node-runtime', process.platform === 'win32' ? 'node.exe' : 'node');
    this.openclawPath = path.join(this.resourcesPath, 'openclaw');
    this.openclawEntry = path.join(this.openclawPath, 'dist', 'index.js');
    this.configDir = path.join(userDataPath, 'openclaw-config');
    this.process = null;
    this.isRunning = false;
    this._listeners = {};
  }

  async checkEmbedded() {
    try {
      await fs.access(this.nodePath);
      await fs.access(this.openclawEntry);
      return true;
    } catch (err) {
      console.error('内嵌资源检查失败:', err.message);
      return false;
    }
  }

  async start() {
    // 不再启动内嵌gateway，使用外部gateway (18789)
    console.log('使用外部 OpenClaw gateway (端口18789)');
    // 模拟启动成功，但实际上不启动内嵌gateway
    setTimeout(() => {
      this.isRunning = true;
      this.emit('started');
    }, 1000);
    return Promise.resolve();
  }

  async startEmbedded() {
    // 不再启动内嵌gateway
    console.log('跳过内嵌gateway启动，使用外部gateway (18789)');
    // 模拟启动成功
    setTimeout(() => {
      this.isRunning = true;
      this.emit('started');
    }, 1000);
  }

  stop() {
    if (this.process) {
      this.process.kill();
      this.process = null;
    }
    this.isRunning = false;
    this.emit('stopped');
  }

  restart() {
    this.stop();
    setTimeout(() => this.start(), 1000);
  }

  async getStatus() {
    // 简单返回运行标志，不依赖 HTTP
    return this.isRunning ? 'running' : 'stopped';
  }

  async setApiKey(provider, apiKey) {
    const envPath = path.join(this.configDir, '.env');
    let envContent = '';
    try {
      envContent = await fs.readFile(envPath, 'utf8');
    } catch {}
    const lines = envContent.split('\n').filter(l => !l.startsWith(`${provider.toUpperCase()}_API_KEY=`));
    lines.push(`${provider.toUpperCase()}_API_KEY=${apiKey}`);
    await fs.writeFile(envPath, lines.join('\n'));
  }

  emit(event, ...args) {
    if (this._listeners[event]) {
      this._listeners[event].forEach(fn => fn(...args));
    }
  }

  on(event, callback) {
    if (!this._listeners[event]) this._listeners[event] = [];
    this._listeners[event].push(callback);
  }
}

export default OpenClawManager;
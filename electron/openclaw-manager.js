import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class OpenClawManager {
  constructor(userDataPath, isDev = false) {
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
    const embedded = await this.checkEmbedded();
    if (!embedded) {
      throw new Error('内嵌 OpenClaw 资源不完整，请检查 resources/openclaw 和 resources/node-runtime');
    }
    console.log('使用内嵌 OpenClaw');
    return this.startEmbedded();
  }

  async startEmbedded() {
    await fs.mkdir(this.configDir, { recursive: true });
    const env = {
      ...process.env,
      OPENCLAW_CONFIG_DIR: this.configDir,
      PORT: '18790',
    };
    console.log('启动内嵌网关（WebSocket 模式），配置目录:', env.OPENCLAW_CONFIG_DIR);
    // 只启动 WebSocket 服务，不依赖 HTTP
    this.process = spawn(this.nodePath, [this.openclawEntry, 'gateway', 'run', '--port', '18790'], {
      cwd: this.openclawPath,
      env,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    if (!this.process) {
      throw new Error('Failed to spawn OpenClaw gateway');
    }
    console.log('子进程 PID:', this.process.pid);
    
    this.process.stdout.on('data', (data) => console.log(`[OpenClaw] ${data}`));
    this.process.stderr.on('data', (data) => console.error(`[OpenClaw ERR] ${data}`));
    this.process.on('close', (code) => {
      console.log(`网关进程退出，代码 ${code}`);
      this.process = null;
      this.isRunning = false;
      this.emit('stopped', code);
    });
    this.process.on('error', (err) => {
      console.error('网关进程错误:', err);
    });

    // 延迟 2 秒后认为网关已启动（WebSocket 模式无需 HTTP 健康检查）
    setTimeout(() => {
      console.log('内嵌网关已启动（WebSocket 模式）');
      this.isRunning = true;
      this.emit('started');
    }, 2000);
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
    // 在 WebSocket 模式下，仅依赖进程状态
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
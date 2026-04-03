/**
 * OpenClaw WebSocket 客户端
 * 用于连接 OpenClaw Gateway (ws://localhost:18789/ws)
 * 集成到 ltdhk.html 聊天界面
 */

class OpenClawWebSocketClient {
    constructor(options = {}) {
        this.options = {
            url: 'ws://localhost:18789/ws',
            reconnectInterval: 3000,
            maxReconnectAttempts: 5,
            debug: true,
            ...options
        };
        
        this.ws = null;
        this.reconnectAttempts = 0;
        this.messageHandlers = new Map();
        this.connectionState = 'disconnected';
        
        // 事件回调
        this.onConnect = null;
        this.onDisconnect = null;
        this.onMessage = null;
        this.onError = null;
        
        this._log('WebSocket客户端初始化完成');
    }
    
    /**
     * 连接到WebSocket服务器
     */
    connect() {
        if (this.connectionState === 'connecting' || this.connectionState === 'connected') {
            this._log('已在连接中或已连接');
            return;
        }
        
        this.connectionState = 'connecting';
        this._log(`正在连接到 ${this.options.url}`);
        
        try {
            this.ws = new WebSocket(this.options.url);
            
            this.ws.onopen = (event) => {
                this.connectionState = 'connected';
                this.reconnectAttempts = 0;
                this._log('WebSocket连接成功');
                
                if (this.onConnect) {
                    this.onConnect(event);
                }
                
                // 发送连接确认消息（包含可能的认证信息）
                const authMessage = {
                    type: 'handshake',
                    timestamp: Date.now(),
                    client: 'ltdhk-ui',
                    version: '1.0'
                };
                
                // 尝试从localStorage或全局变量获取API密钥
                if (typeof window !== 'undefined') {
                    const apiKey = window.openClawApiKey || localStorage.getItem('openclaw_api_key');
                    if (apiKey) {
                        authMessage.auth = apiKey;
                    }
                }
                
                this.send(authMessage);
            };
            
            this.ws.onmessage = (event) => {
                this._log('收到消息:', event.data);
                
                try {
                    const message = JSON.parse(event.data);
                    this._handleMessage(message);
                    
                    if (this.onMessage) {
                        this.onMessage(message);
                    }
                } catch (error) {
                    this._log('消息解析失败:', error, '原始数据:', event.data);
                    
                    // 如果是纯文本消息，直接传递
                    if (this.onMessage) {
                        this.onMessage({
                            type: 'text',
                            content: event.data,
                            raw: true
                        });
                    }
                }
            };
            
            this.ws.onclose = (event) => {
                this.connectionState = 'disconnected';
                this._log(`连接关闭 (代码: ${event.code}, 原因: ${event.reason || '无'})`);
                
                if (this.onDisconnect) {
                    this.onDisconnect(event);
                }
                
                // 自动重连
                this._attemptReconnect();
            };
            
            this.ws.onerror = (error) => {
                this._log('WebSocket错误:', error);
                
                if (this.onError) {
                    this.onError(error);
                }
            };
            
        } catch (error) {
            this._log('连接失败:', error);
            this.connectionState = 'error';
            this._attemptReconnect();
        }
    }
    
    /**
     * 发送消息
     * @param {Object|string} data - 要发送的数据
     */
    send(data) {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
            this._log('无法发送消息: WebSocket未连接');
            return false;
        }
        
        try {
            const message = typeof data === 'string' ? data : JSON.stringify(data);
            this.ws.send(message);
            this._log('消息已发送:', data);
            return true;
        } catch (error) {
            this._log('发送消息失败:', error);
            return false;
        }
    }
    
    /**
     * 发送文本消息（简化接口）
     * @param {string} text - 消息文本
     * @param {Object} metadata - 元数据
     */
    sendText(text, metadata = {}) {
        return this.send({
            type: 'message',
            content: text,
            timestamp: Date.now(),
            sender: 'user',
            ...metadata
        });
    }
    
    /**
     * 断开连接
     */
    disconnect() {
        if (this.ws) {
            this.ws.close(1000, '用户主动断开');
            this.ws = null;
        }
        this.connectionState = 'disconnected';
        this._log('已断开连接');
    }
    
    /**
     * 注册消息处理器
     * @param {string} type - 消息类型
     * @param {Function} handler - 处理函数
     */
    on(type, handler) {
        this.messageHandlers.set(type, handler);
    }
    
    /**
     * 获取连接状态
     */
    getState() {
        return this.connectionState;
    }
    
    /**
     * 是否已连接
     */
    isConnected() {
        return this.connectionState === 'connected';
    }
    
    // 私有方法
    _handleMessage(message) {
        const handler = this.messageHandlers.get(message.type);
        if (handler) {
            handler(message);
        }
    }
    
    _attemptReconnect() {
        if (this.reconnectAttempts >= this.options.maxReconnectAttempts) {
            this._log(`已达到最大重连次数 (${this.options.maxReconnectAttempts})`);
            return;
        }
        
        this.reconnectAttempts++;
        this._log(`将在 ${this.options.reconnectInterval}ms 后尝试重连 (尝试 ${this.reconnectAttempts}/${this.options.maxReconnectAttempts})`);
        
        setTimeout(() => {
            if (this.connectionState !== 'connected') {
                this.connect();
            }
        }, this.options.reconnectInterval);
    }
    
    _log(...args) {
        if (this.options.debug) {
            console.log('[OpenClaw WS]', ...args);
        }
    }
}

/**
 * UI集成助手
 */
class OpenClawUI {
    constructor() {
        this.client = new OpenClawWebSocketClient();
        this.messageContainer = null;
        this.inputElement = null;
        this.sendButton = null;
        
        this._init();
    }
    
    _init() {
        // 等待DOM加载完成
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this._setupUI());
        } else {
            this._setupUI();
        }
    }
    
    _setupUI() {
        // 查找UI元素
        this.messageContainer = document.querySelector('.flex-1.overflow-y-auto.scrollbar-hide');
        this.inputElement = document.querySelector('input[placeholder="Type your message..."]');
        this.sendButton = document.querySelector('button.bg-primary.text-white.p-3.rounded-full');
        
        if (!this.messageContainer || !this.inputElement || !this.sendButton) {
            console.warn('未找到所有必需的UI元素，将延迟重试');
            setTimeout(() => this._setupUI(), 500);
            return;
        }
        
        this._log('UI元素已找到，开始绑定事件');
        
        // 绑定发送按钮
        this.sendButton.addEventListener('click', () => this._sendMessage());
        
        // 绑定回车键
        this.inputElement.addEventListener('keypress', (event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                this._sendMessage();
            }
        });
        
        // 设置WebSocket事件
        this.client.onConnect = () => {
            this._addSystemMessage('已连接到 OpenClaw Gateway', 'success');
            this._updateConnectionStatus(true);
        };
        
        this.client.onDisconnect = () => {
            this._addSystemMessage('与 OpenClaw Gateway 断开连接', 'warning');
            this._updateConnectionStatus(false);
        };
        
        this.client.onMessage = (message) => {
            this._handleIncomingMessage(message);
        };
        
        this.client.onError = (error) => {
            this._addSystemMessage(`连接错误: ${error.message || '未知错误'}`, 'error');
        };
        
        // 连接WebSocket
        this.client.connect();
        
        // 添加欢迎消息
        setTimeout(() => {
            this._addSystemMessage('OpenClaw 聊天界面已就绪，开始对话吧！', 'info');
        }, 1000);
    }
    
    _sendMessage() {
        const text = this.inputElement.value.trim();
        if (!text) return;
        
        // 添加用户消息到界面
        this._addUserMessage(text);
        
        // 发送到OpenClaw
        const sent = this.client.sendText(text);
        
        if (sent) {
            this.inputElement.value = '';
            this.inputElement.focus();
        } else {
            this._addSystemMessage('消息发送失败，请检查连接', 'error');
        }
    }
    
    _addUserMessage(text) {
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        const messageHtml = `
            <div class="flex items-end gap-4 justify-end mt-4">
                <div class="flex flex-col gap-1 items-end max-w-[70%]">
                    <div class="flex items-baseline gap-2 px-1">
                        <span class="text-slate-500 text-[10px]">${timestamp}</span>
                        <span class="text-slate-300 text-xs font-bold uppercase tracking-wider">You</span>
                    </div>
                    <div class="bg-primary/80 backdrop-blur-md rounded-2xl rounded-br-none px-5 py-3 text-sm leading-relaxed text-white shadow-[0_0_15px_rgba(236,91,19,0.3)]">
                        ${this._escapeHtml(text)}
                    </div>
                </div>
                <div class="w-10 h-10 rounded-full bg-cover bg-center border border-slate-500/50" data-alt="User avatar placeholder" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuC5YlZ0lYg3TudyHsnIFgHctHFnLvFrlw0pXUgyzAHQTJFuPfCVW3ZA0EiAhJsLp0OYEmSLl3AN1Bw47-aTg8APrBCqxePXuDn3K15jd3hVeFxNPUiipdYxKPBZU-qzAdwOjOuqK9vWmuC6IMqCqfGXgqapDeaSrWFec31PRg_b8b1uvaYLHa3wYedARIoCCPTQPcWCGbd103Uuexfb5nSo3UFp49JGJ54wwLpf_7D-uL8DhtuCOw1REFh_A_RmLjsPmWs-hfwuFuw');"></div>
            </div>
        `;
        
        this.messageContainer.insertAdjacentHTML('beforeend', messageHtml);
        this._scrollToBottom();
    }
    
    _addSystemMessage(text, type = 'info') {
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        let colorClass = 'text-slate-400';
        let borderClass = 'border-slate-500/30';
        
        if (type === 'success') {
            colorClass = 'text-green-400';
            borderClass = 'border-green-500/30';
        } else if (type === 'warning') {
            colorClass = 'text-yellow-400';
            borderClass = 'border-yellow-500/30';
        } else if (type === 'error') {
            colorClass = 'text-red-400';
            borderClass = 'border-red-500/30';
        }
        
        const messageHtml = `
            <div class="flex items-center justify-center my-2">
                <div class="glass-panel rounded-full px-4 py-2 text-xs ${colorClass} ${borderClass}">
                    <span class="material-symbols-outlined text-[14px] align-middle mr-1">${this._getIconForType(type)}</span>
                    ${this._escapeHtml(text)} • ${timestamp}
                </div>
            </div>
        `;
        
        this.messageContainer.insertAdjacentHTML('beforeend', messageHtml);
        this._scrollToBottom();
    }
    
    _addAIMessage(text, sender = 'AI Assistant') {
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        const messageHtml = `
            <div class="flex items-end gap-4">
                <div class="w-10 h-10 rounded-full bg-cover bg-center border border-primary/50 relative" data-alt="Avatar AI" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBJrc0oeyO-lICnl3IR7nnrzuwYJUO6cI1PgwgNz82tSOmznk7nOjYBRklVZ1y_QqEj4VDqg-ECStb1yN_tDR2r1MoWxeDz4uJZQi4B6EfGx8QVfQQb_gK2CrL-UPI-unUc8kQvheaaL_exoesM4OMfH0NPVbOwAJrQMP4z6ZGkE0WkfixL3Y9k6T3-4v_RDLPn5KC268g1BSzDB-zyb4Pqndyg7V4ezvrroS09KSROwXsyB2o5c3ZW-Elk1cGq9Mr5VPWY8qCBR2E');">
                    <div class="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border border-[#120a07]"></div>
                </div>
                <div class="flex flex-col gap-1 items-start max-w-[70%]">
                    <div class="flex items-baseline gap-2 px-1">
                        <span class="text-primary text-xs font-bold uppercase tracking-wider">${sender}</span>
                        <span class="text-slate-500 text-[10px]">${timestamp}</span>
                    </div>
                    <div class="glass-panel rounded-2xl rounded-bl-none px-5 py-3 text-sm leading-relaxed border-primary/30">
                        ${this._escapeHtml(text)}
                    </div>
                </div>
            </div>
        `;
        
        this.messageContainer.insertAdjacentHTML('beforeend', messageHtml);
        this._scrollToBottom();
    }
    
    _handleIncomingMessage(message) {
        if (message.type === 'text' || message.type === 'message') {
            const content = message.content || message.text || JSON.stringify(message);
            const sender = message.sender || 'AI Assistant';
            
            this._addAIMessage(content, sender);
        } else if (message.type === 'system' || message.type === 'status') {
            this._addSystemMessage(message.content || JSON.stringify(message), 'info');
        } else {
            this._addSystemMessage(`收到消息: ${JSON.stringify(message)}`, 'info');
        }
    }
    
    _updateConnectionStatus(connected) {
        // 更新连接状态指示器（如果有）
        const statusIndicator = document.querySelector('.connection-status');
        if (statusIndicator) {
            statusIndicator.className = `connection-status ${connected ? 'connected' : 'disconnected'}`;
            statusIndicator.textContent = connected ? '在线' : '离线';
        }
    }
    
    _scrollToBottom() {
        setTimeout(() => {
            this.messageContainer.scrollTop = this.messageContainer.scrollHeight;
        }, 100);
    }
    
    _escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    _getIconForType(type) {
        const icons = {
            'info': 'info',
            'success': 'check_circle',
            'warning': 'warning',
            'error': 'error'
        };
        return icons[type] || 'info';
    }
    
    _log(...args) {
        console.log('[OpenClaw UI]', ...args);
    }
}

// 全局导出
window.OpenClawWebSocketClient = OpenClawWebSocketClient;
window.OpenClawUI = OpenClawUI;

// 自动初始化
window.addEventListener('DOMContentLoaded', () => {
    window.openClawUI = new OpenClawUI();
    console.log('OpenClaw UI 已初始化');
});
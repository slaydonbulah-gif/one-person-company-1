import React, { useState, useEffect, useRef } from 'react';
import { OpenClawClient } from 'openclaw-node';

interface Message {
  id: number;
  role: 'user' | 'assistant' | 'system';
  name: string;
  content: string;
  time: string;
  avatar: string;
  color: string;
}

const ChatPageSDK: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'system',
      name: '系统',
      content: '欢迎使用一人公司AI助手！已连接到OpenClaw网关。',
      time: new Date().toLocaleTimeString(),
      avatar: '',
      color: 'gray'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  
  const clientRef = useRef<OpenClawClient | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 初始化OpenClaw客户端
  useEffect(() => {
    const initClient = async () => {
      try {
        console.log('正在初始化OpenClaw客户端...');
        
        // 创建客户端
        const client = new OpenClawClient({
          url: 'ws://127.0.0.1:18789',
          token: 'clawx-44eabb15036abeea5a48af9c2bfe9b80',
          autoReconnect: true,
          maxReconnectAttempts: 5
        });

        // 设置事件监听器
        client.on('connected', (info) => {
          console.log('✅ 已连接到OpenClaw网关:', info);
          setIsConnected(true);
          setConnectionError(null);
          
          // 添加连接成功消息
          setMessages(prev => [...prev, {
            id: prev.length + 1,
            role: 'system',
            name: '系统',
            content: '✅ 连接成功！现在可以开始聊天了。',
            time: new Date().toLocaleTimeString(),
            avatar: '',
            color: 'green'
          }]);
        });

        client.on('disconnected', ({ reason }) => {
          console.log('❌ 断开连接:', reason);
          setIsConnected(false);
          setConnectionError(`连接断开: ${reason}`);
        });

        client.on('error', (err) => {
          console.error('❌ 客户端错误:', err);
          setConnectionError(`客户端错误: ${err.message}`);
        });

        client.on('event', (event) => {
          console.log('📡 网关事件:', event.event, event.payload);
        });

        // 连接
        console.log('正在连接到网关...');
        await client.connect();
        
        clientRef.current = client;
        
      } catch (error) {
        console.error('❌ 初始化失败:', error);
        setConnectionError(`初始化失败: ${error instanceof Error ? error.message : String(error)}`);
        setIsConnected(false);
      }
    };

    initClient();

    // 清理函数
    return () => {
      if (clientRef.current) {
        clientRef.current.disconnect().catch(console.error);
      }
    };
  }, []);

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading || !clientRef.current || !isConnected) {
      console.error('无法发送消息:', { 
        hasInput: !!inputMessage.trim(), 
        isLoading, 
        hasClient: !!clientRef.current,
        isConnected 
      });
      return;
    }

    const userMsg: Message = {
      id: messages.length + 1,
      role: 'user',
      name: '你',
      content: inputMessage,
      time: new Date().toLocaleTimeString(),
      avatar: '',
      color: 'slate'
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      console.log('发送消息:', inputMessage);
      
      // 使用chatSync获取完整响应
      const response = await clientRef.current.chatSync(inputMessage, {
        sessionKey: 'agent:main:main'
      });
      
      console.log('收到响应:', response);
      
      const assistantMsg: Message = {
        id: messages.length + 2,
        role: 'assistant',
        name: 'AI助手',
        content: response,
        time: new Date().toLocaleTimeString(),
        avatar: '',
        color: 'blue'
      };
      
      setMessages(prev => [...prev, assistantMsg]);
      
    } catch (error) {
      console.error('❌ 发送消息失败:', error);
      
      const errorMsg: Message = {
        id: messages.length + 2,
        role: 'system',
        name: '系统',
        content: `发送失败: ${error instanceof Error ? error.message : String(error)}`,
        time: new Date().toLocaleTimeString(),
        avatar: '',
        color: 'red'
      };
      
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      {/* 顶部状态栏 */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <div>
            <h1 className="text-xl font-bold">一人公司AI助手</h1>
            <p className="text-sm text-gray-400">
              {isConnected ? '✅ 已连接到OpenClaw网关' : '❌ 连接断开'}
            </p>
          </div>
        </div>
        {connectionError && (
          <div className="text-sm text-red-400 bg-red-900/30 px-3 py-1 rounded">
            {connectionError}
          </div>
        )}
      </div>

      {/* 聊天区域 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : msg.role === 'assistant'
                  ? 'bg-gray-700 text-white rounded-bl-none'
                  : 'bg-gray-800 text-gray-300 border border-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2 mb-1">
                <div className={`w-2 h-2 rounded-full bg-${msg.color}-500`}></div>
                <span className="font-semibold text-sm">{msg.name}</span>
                <span className="text-xs text-gray-400">{msg.time}</span>
              </div>
              <div className="whitespace-pre-wrap">{msg.content}</div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* 输入区域 */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex space-x-2">
          <textarea
            className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            placeholder={isConnected ? "输入消息..." : "等待连接..."}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            rows={2}
            disabled={!isConnected || isLoading}
          />
          <button
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              isConnected && !isLoading && inputMessage.trim()
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                : 'bg-gray-700 cursor-not-allowed'
            }`}
            onClick={sendMessage}
            disabled={!isConnected || isLoading || !inputMessage.trim()}
          >
            {isLoading ? (
              <div className="flex items-center">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                发送中...
              </div>
            ) : (
              '发送'
            )}
          </button>
        </div>
        <div className="mt-2 text-xs text-gray-500 text-center">
          使用官方OpenClaw Node.js SDK • 按Enter发送，Shift+Enter换行
        </div>
      </div>
    </div>
  );
};

export default ChatPageSDK;
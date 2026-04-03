import React, { useState, useEffect } from 'react';
import MessageList from './MessageList';
import InputArea from './InputArea';
import ChatHeader from './ChatHeader';
import { openclawAPI } from '../../services/openclaw-api';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const ChatWindow: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    console.log('[ChatWindow DEBUG] 组件已加载 - 已修改为iframe模式');
    console.log('[ChatWindow DEBUG] 原组件产生CORS错误已禁用');
    console.log('[ChatWindow DEBUG] 现在显示iframe: /static/ltdhk.html');
    
    // 禁用原OpenClaw连接（会产生CORS错误）
    // openclawAPI.connect()
    //   .then(() => setIsConnected(true))
    //   .catch(err => console.error('连接失败:', err));
    // 
    // loadHistory();
    
    setIsConnected(true); // 设置iframe模式为已连接
    
    return () => {
      // openclawAPI.disconnect();
    };
  }, []);

  // 保存消息到本地存储
  useEffect(() => {
    if (messages.length > 0) {
      // 转换Date对象为字符串以便存储
      const messagesForStorage = messages.map(msg => ({
        ...msg,
        timestamp: msg.timestamp.toISOString(),
      }));
      localStorage.setItem('chat_messages', JSON.stringify(messagesForStorage));
    } else {
      localStorage.removeItem('chat_messages');
    }
  }, [messages]);

  const loadHistory = async () => {
    try {
      const history = await openclawAPI.getHistory();
      setMessages(history);
    } catch (error) {
      console.error('加载历史失败:', error);
    }
  };

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;
    
    // 添加用户消息
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    
    // 发送到OpenClaw
    setIsLoading(true);
    try {
      const aiResponse = await openclawAPI.sendMessage(content);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse.content,
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('发送消息失败:', error);
      // 添加错误消息
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        content: '消息发送失败，请检查网络连接',
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    localStorage.removeItem('chat_messages');
    openclawAPI.clearSession();
  };

  // 直接显示 OpenClaw 聊天界面 iframe（占据整个空间）
  return (
    <div className="w-full h-full bg-transparent overflow-hidden">
      {/* 简单的顶层调试信息 */}
      <div className="absolute top-2 right-2 z-50">
        <div className="bg-yellow-500 text-black p-2 rounded-lg text-center font-bold text-sm shadow-lg">
          🚀 OpenClaw iframe模式
        </div>
      </div>
      
      {/* iframe 占据100%空间 */}
      <iframe 
        src="/static/ltdhk.html"
        className="w-full h-full border-0"
        title="OpenClaw AI Chat"
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals"
        allow="fullscreen"
        style={{ minHeight: '800px' }}
        onLoad={() => console.log('[ChatWindow] OpenClaw聊天iframe加载完成 - 占据全屏')}
        onError={(e) => console.log('[ChatWindow] iframe加载错误:', e)}
      />
    </div>
  );
};

export default ChatWindow;
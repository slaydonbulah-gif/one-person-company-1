import React from 'react';

const ChatPage: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-[#120a07] overflow-hidden">
      {/* 简单的顶部调试信息 */}
      <div className="absolute top-2 right-2 z-50">
        <div className="bg-yellow-500 text-black p-2 rounded-lg text-center font-bold text-sm shadow-lg">
          🚀 OpenClaw聊天界面 (ltdhk.html)
        </div>
      </div>
      
      {/* 全屏iframe显示ltdhk.html */}
      <iframe 
        src="/static/ltdhk.html"
        className="w-full h-full border-0"
        title="OpenClaw AI Chat"
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals"
        allow="fullscreen"
        onLoad={() => console.log('[ChatPage] ltdhk.html iframe加载完成 - 全屏模式')}
        onError={(e) => console.log('[ChatPage] iframe加载错误:', e)}
      />
      
      {/* 底部调试信息 */}
      <div className="fixed bottom-2 left-2 z-50">
        <div className="bg-green-900/90 text-white p-2 rounded-lg text-xs font-mono">
          路径: /static/ltdhk.html | 全屏iframe模式
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
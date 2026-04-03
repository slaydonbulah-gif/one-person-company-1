import React from 'react';

const ControlPanel: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-[#120a07] overflow-hidden">
      {/* 简单的顶部调试信息 */}
      <div className="absolute top-2 right-2 z-50">
        <div className="bg-yellow-500 text-black p-2 rounded-lg text-center font-bold text-sm shadow-lg">
          🎛️ OpenClaw控制面板 (kzmb.html)
        </div>
      </div>
      
      {/* 全屏iframe显示kzmb.html */}
      <iframe 
        src="/static/kzmb.html"
        className="w-full h-full border-0"
        title="OpenClaw Control Panel"
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals"
        allow="fullscreen"
        onLoad={() => console.log('[ControlPanel] kzmb.html iframe加载完成 - 全屏模式')}
        onError={(e) => console.log('[ControlPanel] iframe加载错误:', e)}
      />
      
      {/* 底部调试信息 */}
      <div className="fixed bottom-2 left-2 z-50">
        <div className="bg-blue-900/90 text-white p-2 rounded-lg text-xs font-mono">
          路径: /static/kzmb.html | 全屏iframe模式
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ChatConfig {
  // 记忆深度：AI能看到的最近消息条数
  memoryDepth: number;
  // 是否启用思考过程显示（HTTP模式下不可用）
  showThinking: boolean;
  // 是否保存聊天历史
  saveHistory: boolean;
  // 最大显示消息数（UI滚动，不影响AI记忆）
  maxDisplayMessages: number;
}

interface ChatConfigStore {
  config: ChatConfig;
  updateConfig: (updates: Partial<ChatConfig>) => void;
  resetConfig: () => void;
}

const defaultConfig: ChatConfig = {
  memoryDepth: 10, // 默认10条，平衡成本与记忆
  showThinking: false, // HTTP模式不支持实时思考显示
  saveHistory: true, // 默认保存历史
  maxDisplayMessages: 100, // UI最多显示100条，可滚动查看
};

export const useChatConfigStore = create<ChatConfigStore>()(
  persist(
    (set) => ({
      config: defaultConfig,
      updateConfig: (updates) =>
        set((state) => ({
          config: { ...state.config, ...updates },
        })),
      resetConfig: () =>
        set({
          config: defaultConfig,
        }),
    }),
    {
      name: 'chat-config-storage', // localStorage中的key
    }
  )
);

// 导出默认配置常量供其他地方使用
export const DEFAULT_MEMORY_DEPTH = 10;
export const MAX_MEMORY_DEPTH = 50; // 安全上限，避免token超限
export const MIN_MEMORY_DEPTH = 3; // 最低实用值
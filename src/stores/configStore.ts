import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ModelConfig {
  id: string;
  name: string;
  model: string;
  provider: string;
  apiKey: string;
  baseUrl?: string;
  isDefault?: boolean;
}

interface ConfigState {
  serviceUrl: string;
  authToken: string;
  models: ModelConfig[];
  setServiceUrl: (url: string) => void;
  setAuthToken: (token: string) => void;
  addModel: (model: ModelConfig) => void;
  updateModel: (id: string, updates: Partial<ModelConfig>) => void;
  removeModel: (id: string) => void;
  setDefaultModel: (id: string) => void;
  getDefaultModelId: () => string | null;
  getDefaultModel: () => string;
}

export const useConfigStore = create<ConfigState>()(
  persist(
    (set, get) => ({
      serviceUrl: 'http://127.0.0.1:18789',
      authToken: '',
      models: [],
      setServiceUrl: (url) => set({ serviceUrl: url }),
      setAuthToken: (token) => set({ authToken: token }),
      addModel: (model) => set((state) => ({ models: [...state.models, model] })),
      updateModel: (id, updates) =>
        set((state) => ({
          models: state.models.map((m) => (m.id === id ? { ...m, ...updates } : m)),
        })),
      removeModel: (id) => set((state) => ({ models: state.models.filter((m) => m.id !== id) })),
      setDefaultModel: (id) =>
        set((state) => ({
          models: state.models.map((m) => ({ ...m, isDefault: m.id === id })),
        })),
      getDefaultModelId: () => get().models.find((m) => m.isDefault)?.id || null,
      getDefaultModel: () => get().models.find((m) => m.isDefault)?.model || '',
    }),
    { name: 'one-person-company-config' }
  )
);
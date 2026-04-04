import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Role {
  id: number;
  name: string;
  category: string;
  description: string;
  rating: number;
  image: string;
  systemPrompt?: string;
  model?: string;
  // 聊天相关字段
  chatEnabled?: boolean;
  sessionId?: string;
}

interface RoleState {
  hiredRoles: Role[];
  hireRole: (role: Role) => void;
  fireRole: (roleId: number) => void;
  updateRole: (roleId: number, updates: Partial<Role>) => void;
}

export const useRoleStore = create<RoleState>()(
  persist(
    (set) => ({
      hiredRoles: [],
      hireRole: (role) =>
        set((state) => ({
          hiredRoles: [...state.hiredRoles, role],
        })),
      fireRole: (roleId) =>
        set((state) => ({
          hiredRoles: state.hiredRoles.filter((r) => r.id !== roleId),
        })),
      updateRole: (roleId, updates) =>
        set((state) => ({
          hiredRoles: state.hiredRoles.map((r) =>
            r.id === roleId ? { ...r, ...updates } : r
          ),
        })),
    }),
    {
      name: 'hired-roles',
    }
  )
);
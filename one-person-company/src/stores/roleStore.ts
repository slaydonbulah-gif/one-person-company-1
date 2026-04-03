// src/stores/roleStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Role {
  id: number;
  name: string;
  category: string;
  description: string;
  rating: number;
  image: string;
  systemPrompt?: string;   // 角色的系统提示词（可编辑）
  model?: string;          // 角色专属模型（可选）
}

interface RoleState {
  hiredRoles: Role[];               // 已雇佣的角色列表
  hireRole: (role: Role) => void;   // 雇佣角色
  fireRole: (roleId: number) => void; // 解雇角色
  updateRole: (roleId: number, updates: Partial<Role>) => void; // 更新角色配置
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
      name: 'hired-roles', // 本地存储的 key
    }
  )
);
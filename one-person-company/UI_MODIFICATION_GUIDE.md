# UI 修改指南 - MyCompany 页面

## 📋 核心原则

### 1. 备份优先
- **修改前必备份**：`copy MyCompany.tsx MyCompany_backup_YYYY-MM-DD.tsx`
- **Git提交**：每次重大修改后提交到GitHub，避免版本丢失
- **工作记录**：更新`memory/episodic/YYYY-MM-DD.md`记录修改细节

### 2. UI风格一致性
- **主题色**：橙色 `#ec5b13` (CSS变量: `--primary`)
- **背景系统**：Galaxy风格（粒子、星星、动态光晕）使用`galaxy-bg`类
- **玻璃态效果**：`glass-panel`类 (`backdrop-filter: blur(12px)`)
- **字体**：白色文本，灰色辅助文字 (`text-slate-400`)

### 3. 布局结构
```
MyCompany页面结构：
├── 左边导航栏 (固定宽度，深色背景)
├── 右边内容区 (自适应)
    ├── 窗口标题栏 (显示当前模块路径)
    └── 内容区域
        ├── 3D旋转卡片 (当showRoleMarket=false)
        └── 角色市场网格 (当showRoleMarket=true)
```

## 🔧 关键修改点记录

### 2026-03-16 修改总结

#### 1. 角色市场集成到MyCompany
- **目的**：在MyCompany页面内切换显示角色市场，而非独立页面
- **实现**：
  - 添加`showRoleMarket`状态，监听`#agents` hash变化
  - 条件渲染：`showRoleMarket ? 角色市场 : 3D旋转卡片`
  - 导航同步：点击侧边栏链接更新hash，触发状态变化

#### 2. 自适应网格布局
- **原布局**：`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`
- **新布局**：`grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5`
- **响应逻辑**：
  - 窗口缩短：3列 (`md:grid-cols-3`)
  - 正常宽度：4列 (`lg:grid-cols-4`) 
  - 窗口拉长：5列 (`xl:grid-cols-5`)

#### 3. 导航栏动态高亮
- **我的公司按钮**：
  ```jsx
  className={`... ${!showRoleMarket ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
  ```
  ```jsx
  <span className={`material-symbols-outlined ${!showRoleMarket ? 'text-primary' : 'group-hover:text-primary'}`}>
  ```

- **角色市场按钮**：
  ```jsx
  className={`... ${showRoleMarket ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
  ```
  ```jsx
  <span className={`material-symbols-outlined ${showRoleMarket ? 'text-primary' : 'group-hover:text-blue-400'}`}>
  ```

#### 4. 窗口标题动态更新
- **位置**：窗口标题栏左侧
- **逻辑**：
  ```jsx
  {showRoleMarket ? '我的公司 / 角色市场' : '我的公司 / 团队概览'}
  ```
- **描述文本**：将"选择并雇佣您的AI团队成员"从角色市场内容区移到窗口标题下方
  ```jsx
  {showRoleMarket && (
    <span className="text-sm text-slate-400">选择并雇佣您的AI团队成员</span>
  )}
  ```

#### 5. 角色市场数据
- **图片质量**：使用高质量职业照片，非卡通风格
- **数据源**：基于MyCompany现有成员图片风格
- **字段**：`id`, `name`, `category`, `description`, `rating`, `image`

## 🚨 常见问题与解决

### 1. Vite编译错误
- **症状**：`Expected ',' or ')' but found 'Identifier'`
- **原因**：JSX注释语法错误，在条件渲染分支中使用`{/* 注释 */}`
- **解决**：改为`// 注释`或确保注释在JSX表达式外部

### 2. 导航高亮不更新
- **检查**：`showRoleMarket`状态是否正确响应hash变化
- **验证**：`useEffect`中的`handleHashChange`函数是否正常执行

### 3. 样式不生效
- **检查**：Tailwind类名是否正确，尤其响应式前缀
- **验证**：CSS变量和自定义样式是否正确定义

## 📁 文件结构说明

### 关键文件
- `src/pages/MyCompany.tsx` - 主页面组件
- `src/App.tsx` - 路由逻辑（已修改为MyCompany内处理agents）
- `src/pages/RoleMarket.tsx` - 旧版角色市场（已弃用）

### 备份文件命名规范
- `MyCompany_backup_YYYY-MM-DD.tsx` - 按日期备份
- `MyCompany_backup_before_[功能描述].tsx` - 功能修改前备份

## 🔄 工作流程

1. **备份当前文件**
2. **记录修改计划**（在episodic memory中）
3. **实施修改**（小步迭代，频繁测试）
4. **重启Vite服务器**验证
5. **更新修改指南**（本文件）
6. **提交到GitHub**（带描述性提交信息）
7. **通知用户**修改完成

## 📝 用户偏好记录

### 已确认偏好
- ✅ **厌恶卡通风格**：使用职业照片，非卡通头像
- ✅ **喜欢Galaxy背景**：粒子、星星、动态光晕效果
- ✅ **重视UI美观**：玻璃态效果，现代化设计
- ✅ **每行4个卡片**：网格布局，自适应响应式
- ✅ **橙色主题**：`#ec5b13`为主色调

### 待确认偏好
- ❓ **背景选择小组件**：具体指哪个组件？需要跟随哪个模块？
- ❓ **角色市场筛选功能**：是否需要更高级的筛选/排序？

---

**最后更新**：2026-03-16  
**更新者**：总指挥·贾维斯 🎯  
**状态**：基础修改指南完成，等待用户验收和补充细节
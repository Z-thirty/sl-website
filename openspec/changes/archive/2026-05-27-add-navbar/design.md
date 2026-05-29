## Context

个人品牌站已完成 Hero Section、粒子背景和主题切换功能。当前页面是一个长单页，包含 Hero Section 和一个占位的 projects section。需要添加导航栏让用户能快速跳转到不同区域。

现有组件结构：
- `src/components/Hero/Hero.tsx` — 全屏首屏
- `src/components/ThemeToggle.tsx` — 主题切换按钮（z-50）
- `src/App.tsx` — 主应用组件

## Goals / Non-Goals

**Goals:**
- 添加固定顶部导航栏，包含 Logo 和锚点导航
- 实现平滑滚动跳转
- 添加背景模糊（毛玻璃）效果
- 正确管理 z-index 层级（低于 ThemeToggle）
- 保持轻量级，无额外依赖

**Non-Goals:**
- 移动端汉堡菜单（保持简化导航）
- 多级下拉菜单
- 搜索功能
- 用户认证系统

## Decisions

### 导航栏结构

**选择：单一 Navbar 组件 + 子组件拆分**

```
src/components/
└── Navbar/
    ├── Navbar.tsx           → 主容器
    ├── NavbarLogo.tsx       → 左侧品牌名
    └── NavbarLinks.tsx      → 右侧导航链接
```

理由：
- 保持组件单一职责，便于维护
- Logo 和 Links 未来可能独立定制

替代方案：单一文件实现 — 代码量不大，但拆分更清晰。

### 滚动行为实现

**选择：原生 `scrollIntoView` + CSS `scroll-behavior: smooth`**

实现要点：
- `<html>` 元素添加 `scroll-behavior: smooth`（在 `index.css` 中）
- 点击链接调用 `element.scrollIntoView({ behavior: 'smooth' })`
- 无需额外库（如 `react-scroll`）

理由：
- 原生 API 足够，无额外依赖
- CSS `scroll-behavior: smooth` 提供全局平滑滚动

替代方案：`react-scroll` 库 — 约 15KB gzip，功能更强但过重。

### 背景模糊效果

**选择：Intersection Observer 监听滚动 + Tailwind `backdrop-blur`**

实现要点：
- 监听 `scroll` 事件，检测 `window.scrollY > 0`
- 滚动时添加 `bg-white/80 dark:bg-slate-900/80 backdrop-blur-md`
- 未滚动时背景透明

理由：
- `backdrop-blur` 是 Tailwind 内置，无需额外 CSS
- Intersection Observer 比直接监听 scroll 性能更好

替代方案：纯 CSS `position: sticky` — 无法实现滚动检测效果。

### z-index 管理

**层级设计：**

```
ThemeToggle:    z-50  ← 最高，始终可点击
Navbar:         z-40  ← 高于 Hero 内容
Hero 内容:       z-20
Hero 遮罩层:     z-10
ParticleCanvas: z-0
```

理由：
- ThemeToggle 必须始终可访问
- Navbar 需要在 Hero 内容上方但不遮挡 ThemeToggle

### 响应式设计

**选择：简化移动端布局**

- 桌面端：水平排列，Logo 左侧，链接右侧
- 移动端：保持水平排列，缩小字号和间距
- 不做汉堡菜单（out-of-scope）

理由：
- 个人品牌站导航简单（仅 3 个链接），移动端简化足够
- 汉堡菜单增加复杂度但收益有限

## Risks / Trade-offs

### 性能风险：scroll 事件监听

**缓解策略：**
- 使用 `requestAnimationFrame` throttle scroll 事件
- 或使用 Intersection Observer 替代直接 scroll 监听
- 现代浏览器已优化 scroll 事件处理

### z-index 管理风险

**缓解策略：**
- 在 design.md 中明确记录层级规范
- Navbar 使用 z-40，预留 z-45 空间给其他组件
- 避免使用 `z-index: 9999` 等极端值

### 主题切换时模糊效果一致性

**缓解策略：**
- 明亮模式：`bg-white/80 dark:bg-slate-900/80 backdrop-blur-md`
- 与 Hero 遮罩层的透明度保持一致

## Migration Plan

无现有功能迁移，全新代码。

部署步骤：
1. 创建 Navbar 组件
2. 更新 App.tsx 引入 Navbar
3. 更新 index.css 添加 `scroll-behavior: smooth`
4. 测试 z-index 层级
5. 测试移动端响应式

回滚策略：删除 Navbar 组件，恢复 App.tsx 即可。

## Open Questions

无。所有技术决策已明确。

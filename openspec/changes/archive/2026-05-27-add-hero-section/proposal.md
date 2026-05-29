## Why

个人品牌站需要一个视觉冲击力强、能快速传递个人身份的首屏。当前页面是 Vite 默认模板，无法展示个人品牌和技能，也无法引导访客了解项目。

## What Changes

在页面顶部添加全屏高度的 Hero Section，包含：

- **内容区域**：居中显示姓名、职业标签、一句话介绍
- **CTA 按钮**：引导用户跳转到项目区域（锚点 `#projects`）
- **动态背景**：CSS 渐变底色 + Canvas 粒子叠加，粒子间有连线效果，响应鼠标移动
- **主题切换**：右上角固定位置提供明亮/暗黑模式切换按钮
- **响应式设计**：移动端减少粒子数量保证性能

## Capabilities

### New Capabilities

- `hero-section`: 全屏首屏展示区域，包含个人信息和 CTA 按钮
- `particle-background`: 基于 Canvas 的动态粒子背景效果，支持鼠标互动和移动端降级
- `theme-toggle`: 明亮/暗黑主题切换功能，持久化到 localStorage

### Modified Capabilities

无

## Impact

- **新增组件**：`Hero.tsx`、`ParticleCanvas.tsx`、`ThemeToggle.tsx`
- **新增 Context**：`ThemeContext.tsx` 用于管理主题状态
- **无外部依赖**：粒子效果使用纯 Canvas 实现，0 额外依赖
- **性能影响**：Canvas 渲染会增加 CPU 使用，但通过减少移动端粒子数量和 `prefers-reduced-motion` 降级来缓解
- **首屏加载**：目标保持 < 2 秒，所有组件懒加载

## Out of Scope

- **项目区域**（`#projects`）的实现 — 本变更仅添加 CTA 锚点，项目内容留待后续变更
- **其他动画效果** — 除粒子背景外，不做任何其他动画（文字渐入、按钮悬停动画等）
- **导航栏** — 不做顶部导航栏或菜单
- **后端 API** — 不涉及任何后端接口或数据获取
- **多语言支持**
- **高级主题自定义**（仅支持明亮/暗黑两档）

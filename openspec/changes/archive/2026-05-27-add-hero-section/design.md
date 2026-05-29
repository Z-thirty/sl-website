## Context

当前项目是 Vite 7 + React 19 的默认模板，包含基础的 demo 页面。需要改造为个人品牌站，首要任务是添加一个视觉冲击力强的 Hero Section 作为入口。

技术约束：
- 首屏加载 < 2 秒（GitHub Pages 部署）
- 使用 Tailwind CSS v4（已通过 `@import "tailwindcss"` 启用）
- 支持 React 19 新特性（如可用）

## Goals / Non-Goals

**Goals:**
- 创建全屏 Hero Section，展示个人信息（姓名、职业、一句话介绍）
- 实现科技感的动态粒子背景，支持鼠标互动
- 提供明亮/暗黑主题切换，持久化用户偏好
- 保证移动端性能（减少粒子数量）
- 避免首屏主题闪烁（FOUC）

**Non-Goals:**
- 实现项目区域（`#projects`）内容，仅添加锚点
- 多语言支持
- 高级主题自定义（仅两档切换）

## Decisions

### 粒子背景：CSS 渐变底 + Canvas 粒子叠加

**选择：双层背景方案**

底层：CSS 渐变（静态）
- 明亮模式：`bg-gradient-to-br from-slate-50 to-slate-200`
- 暗黑模式：`bg-gradient-to-br from-slate-900 to-slate-800`

上层：Canvas 粒子（动态）
- 纯 Canvas 手写，不使用 `react-tsparticles`
- 粒子颜色半透明，与渐变底融合

理由：
- CSS 渐变提供基础氛围，粒子增加科技动感
- 双层分离便于性能优化（Canvas 可独立降级）
- `react-tsparticles` 约 40KB gzip，与首屏 <2s 目标冲突
- 纯 Canvas 完全可控，便于精确调整移动端降级策略

替代方案：仅 Canvas 渐变 — 实现复杂且性能更差。

### 主题管理：React Context + localStorage

**选择：创建 `ThemeContext` 管理 `light/dark` 状态**

实现要点：
- Context 提供当前主题和切换函数
- 主题切换时更新 `<html class="dark">` 和 localStorage
- Canvas 粒子颜色从 Context 读取，主题切换时自动更新
- 内联 script（在 `<head>` 中）同步读取 localStorage，避免 FOUC

```
┌─────────────────────────────────────────────┐
│         Theme Management Flow                │
├─────────────────────────────────────────────┤
│                                              │
│  index.html inline script                    │
│       │                                      │
│       ▼                                      │
│  <html class="dark"> (同步设置)               │
│       │                                      │
│       ▼                                      │
│  ThemeContext 初始化                          │
│       │                                      │
│       ├── 读取 localStorage                   │
│       ├── 回退到 prefers-color-scheme         │
│       └── 提供切换函数                        │
│                                              │
└─────────────────────────────────────────────┘
```

### 组件结构

```
src/
├── components/
│   ├── Hero/
│   │   ├── Hero.tsx           → 主容器，100vh
│   │   └── ParticleCanvas.tsx → Canvas 粒子动画
│   └── ThemeToggle.tsx         → 切换按钮（右上角固定）
├── context/
│   └── ThemeContext.tsx        → 主题状态管理
├── App.tsx                     → 使用 Hero + ThemeToggle
└── main.tsx                    → ThemeProvider 包裹
```

### 背景效果参数

**CSS 渐变底色（Tailwind v4）：**
| 模式 | 渐变方向 | 起始色 | 结束色 |
|------|----------|--------|--------|
| 明亮 | `to-br` | `slate-50` | `slate-200` |
| 暗黑 | `to-br` | `slate-900` | `slate-800` |

**Canvas 粒子层：**
| 参数 | 桌面端 | 移动端 |
|------|--------|--------|
| 粒子数量 | 80 | 30 |
| 连线阈值 | 120px | 80px |
| 粒子速度 | 0.5-1.5 | 0.3-1.0 |
| 鼠标互动 | 吸引/排斥 | 禁用 |

粒子颜色（与渐变底融合）：
- 明亮模式：粒子 `rgba(51, 65, 85, 1)`（slate-700），连线 `rgba(51, 65, 85, 0.5)`
- 暗黑模式：粒子 `rgba(34, 211, 238, 1)`（cyan-400），连线 `rgba(34, 211, 238, 0.5)`

### CTA 按钮

实现要点：
- 链接跳转到 `#projects` 锚点
- 提供 hover 颜色变化（可访问性需求，非动画）
- 提供 `focus:ring` 焦点状态，确保键盘导航可见

在粒子 Canvas 上方添加半透明遮罩层（overlay）：
- 明亮模式：`bg-white/30`
- 暗黑模式：`bg-slate-900/30`

确保 WCAG AA 对比度标准。

## Risks / Trade-offs

### 性能风险：Canvas 动画在低端设备掉帧

**缓解策略：**
- 移动端强制减少粒子数量（80 → 30）
- 检测 `prefers-reduced-motion`，降级为静态渐变
- 使用 `requestAnimationFrame` 控制帧率
- 监控 FPS，必要时进一步降级

### FOUC 风险：页面加载时主题闪烁

**缓解策略：**
- 在 `index.html` 的 `<head>` 中添加内联 script
- 同步读取 localStorage 并在渲染前设置 `<html class="">`
- 示例代码将写入 `index.html`

### GitHub Pages base path 问题

部署路径为 `/sl-website/`，需确保：
- 静态资源路径正确
- 锚点跳转 `#projects` 不受影响

## Migration Plan

无现有功能迁移，全新代码。

部署步骤：
1. 实现所有组件和 Context
2. 在 `index.html` 添加防 FOUC 内联 script
3. 测试移动端性能（Chrome DevTools 设备模拟）
4. 验证暗色模式切换和持久化
5. 检查首屏加载时间（Lighthouse）

回滚策略：删除新增文件，恢复默认 `App.tsx` 即可。

## Open Questions

无。所有技术决策已明确。

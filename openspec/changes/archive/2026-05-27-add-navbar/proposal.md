## Why

个人品牌站需要一个固定的顶部导航栏，让用户在任何位置都能快速访问主要页面区域。当前页面只有 Hero Section，缺乏导航入口，用户无法方便地跳转到项目或联系信息区域。

## What Changes

添加固定在页面顶部的导航栏组件，包含：

- **Logo/名字**：左侧显示个人品牌标识
- **导航链接**：右侧显示"首页"、"项目"、"联系我"三个锚点链接
- **平滑滚动**：点击导航链接平滑滚动到对应 section
- **背景模糊效果**：滚动时导航栏显示 `backdrop-blur` 毛玻璃效果
- **响应式设计**：移动端适配（可折叠或简化）

## Capabilities

### New Capabilities

- `navbar`: 固定顶部导航栏，包含 Logo 和锚点导航链接，支持平滑滚动和背景模糊

### Modified Capabilities

无

## Impact

- **新增组件**：`src/components/Navbar.tsx`
- **修改文件**：`App.tsx` 中引入 Navbar 组件
- **CSS 依赖**：Tailwind CSS v4 的 `backdrop-blur` 和 `scroll-behavior: smooth`
- **无外部依赖**：纯 CSS + 原生 `scrollIntoView` API
- **性能影响**：几乎无影响，仅添加一个轻量组件
- **z-index 管理**：Navbar 需要高于 Hero 内容但低于 ThemeToggle

## Out of Scope

- **搜索功能** — 不做站内搜索
- **多级下拉菜单** — 不做任何嵌套子菜单
- **用户登录/注册** — 不涉及任何认证系统
- **移动端汉堡菜单** — 移动端保持简化导航，不做折叠菜单
- **动态路由** — 不做页面路由，保持单页锚点跳转

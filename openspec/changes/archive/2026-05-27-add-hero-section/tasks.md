## 1. 基础设施

- [x] 1.1 创建目录结构：`src/components/Hero/`、`src/components/`、`src/context/`
- [x] 1.2 在 `index.html` 的 `<head>` 中添加防 FOUC 内联 script
- [x] 1.3 在 `src/index.css` 中添加自定义动画（如需要）

## 2. 主题管理

- [x] 2.1 创建 `src/context/ThemeContext.tsx`，包含 `ThemeProvider` 和 `useTheme` hook
- [x] 2.2 实现主题切换逻辑：localStorage 持久化 + `prefers-color-scheme` 回退
- [x] 2.3 在 `src/main.tsx` 中用 `ThemeProvider` 包裹 `App`

## 3. ThemeToggle 组件

- [x] 3.1 创建 `src/components/ThemeToggle.tsx`
- [x] 3.2 实现切换按钮 UI（太阳/月亮图标，固定在右上角）
- [x] 3.3 添加键盘可访问性（Tab 聚焦、Enter/Space 触发）
- [x] 3.4 在 `App.tsx` 中添加 `ThemeToggle` 组件

## 4. 粒子背景组件

- [x] 4.1 创建 `src/components/Hero/ParticleCanvas.tsx`，设置 Canvas 元素
- [x] 4.2 实现粒子类：位置、速度、颜色、更新逻辑
- [x] 4.3 实现粒子动画循环：`requestAnimationFrame`
- [x] 4.4 添加粒子间连线逻辑（距离阈值判断）
- [x] 4.5 实现鼠标互动效果（排斥/吸引）
- [x] 4.6 实现窗口 resize 处理（debounce + 重新计算）
- [x] 4.7 添加 `prefers-reduced-motion` 降级为静态背景
- [x] 4.8 从 ThemeContext 读取主题，动态调整粒子颜色
- [x] 4.9 移动端降级：减少粒子数量和连线阈值
- [x] 4.10 添加组件卸载清理（`cancelAnimationFrame`、事件监听器移除）

## 5. Hero 组件

- [x] 5.1 创建 `src/components/Hero/Hero.tsx`，设置 100vh 容器
- [x] 5.2 添加 CSS 渐变背景底色（明亮：`bg-gradient-to-br from-slate-50 to-slate-200`，暗黑：`from-slate-900 to-slate-800`）
- [x] 5.3 实现内容区域：姓名（大标题）、职业标签、一句话介绍
- [x] 5.4 添加半透明遮罩层确保文字可读性
- [x] 5.5 实现 CTA 按钮，点击跳转到 `#projects` 锚点（无悬停动画）
- [x] 5.6 添加响应式样式（移动端字号、间距调整）
- [x] 5.7 添加键盘可访问性（Tab 导航、Enter 触发）
- [x] 5.8 在 `Hero.tsx` 中引入 `ParticleCanvas` 组件作为叠加层

## 6. 集成与清理

- [x] 6.1 在 `App.tsx` 中替换默认内容为 `Hero` 组件
- [x] 6.2 删除 `src/App.css` 中不再使用的样式
- [x] 6.3 删除 `src/assets/` 中不再使用的资源（如 hero.png）
- [x] 6.4 验证暗色模式切换和持久化
- [x] 6.5 验证移动端性能（Chrome DevTools 设备模拟）

## 7. 测试与验证

- [x] 7.1 测试首屏加载时间（Lighthouse Performance > 90）
- [x] 7.2 测试 `prefers-reduced-motion` 降级
- [x] 7.3 测试键盘可访问性（仅 Tab 导航整个 Hero）
- [x] 7.4 测试 localStorage 不可用时的降级行为
- [x] 7.5 验证文字与背景对比度符合 WCAG AA 标准

## Why

个人品牌站需要一个项目展示区域，让访客快速了解开发者的项目经验和技能。当前 Hero Section 的 CTA 按钮指向一个占位的 `#projects` section，需要实现真正的项目展示内容。同时需要更新 Hero CTA 按钮的锚点目标。

## What Changes

添加项目展示区域（Project Section），包含：

- **卡片式布局**：响应式网格展示项目卡片
- **项目卡片内容**：项目截图、项目名称、项目简介、GitHub 链接
- **最少 4 个项目**：支持动态配置项目数量
- **悬浮特效**：鼠标悬浮时卡片有微交互效果
- **功能修改**：更新 Hero CTA 按钮锚点跳转到 `#projects`

## Capabilities

### New Capabilities

- `project-section`: 项目展示区域，卡片式布局，支持悬浮特效和响应式网格

### Modified Capabilities

- `hero-section`: 更新 CTA 按钮锚点目标（从 `#projects` 占位到真正的 project section）

## Impact

- **新增组件**：`src/components/Projects/ProjectSection.tsx`、`ProjectCard.tsx`
- **修改文件**：`Hero.tsx`（更新 CTA 按钮锚点）
- **修改文件**：`App.tsx`（引入 ProjectSection，移除占位 section）
- **CSS 依赖**：Tailwind CSS v4 的 `group-hover`、`transition`、`transform`
- **无外部依赖**：纯 CSS + 原生图片 lazy loading
- **性能影响**：图片使用 `loading="lazy"` 优化首屏加载

## Out of Scope

- **项目详情页** — 不做单独的项目详情页面，仅卡片展示
- **项目搜索功能** — 不做项目搜索或筛选
- **项目分类/标签** — 不做项目分类筛选
- **分页加载** — 不做分页，一次展示所有项目
- **项目排序** — 不做排序功能

## Context

个人品牌站已完成 Hero Section、粒子背景、主题切换和导航栏。当前 `#projects` section 是一个占位区域，需要实现真正的项目展示内容。同时需要更新 Hero CTA 按钮的锚点目标。

现有组件结构：
- `src/components/Hero/Hero.tsx` — 全屏首屏，CTA 按钮指向 `#projects`
- `src/App.tsx` — 主应用组件，包含占位的 projects section

## Goals / Non-Goals

**Goals:**
- 添加项目展示区域，卡片式布局展示项目作品
- 实现响应式网格（3/2/1 列）
- 添加悬浮微交互效果
- 更新 Hero CTA 按钮锚点到真正的 `#projects`
- 保持轻量级，无额外依赖

**Non-Goals:**
- 项目详情页
- 项目搜索/筛选功能
- 项目分类/标签
- 分页加载
- 项目排序

## Decisions

### 组件结构

**选择：ProjectSection + ProjectCard 子组件拆分**

```
src/components/Projects/
├── ProjectSection.tsx   → 主容器 + 网格布局
└── ProjectCard.tsx      → 单个项目卡片
```

理由：
- 保持组件单一职责，便于维护
- ProjectCard 可复用于其他场景

### 数据结构

**选择：TypeScript 接口定义项目数据**

```typescript
interface Project {
  id: string
  title: string
  description: string
  imageUrl?: string
  githubUrl?: string
}
```

理由：
- TypeScript 类型安全
- 可选字段处理边界情况（无截图、无 GitHub 链接）

### 悬浮特效实现

**选择：CSS `group-hover` + Tailwind transition**

实现要点：
- 使用 `group` 和 `group-hover:` 前缀实现父级悬浮控制子元素
- `transform translate-y` 实现上移效果
- `shadow-lg` 增强阴影
- `transition-all duration-300` 平滑过渡

理由：
- 纯 CSS 实现，无 JavaScript 开销
- Tailwind 内置支持，无需额外 CSS

### 响应式网格

**选择：Tailwind CSS Grid + 响应式前缀**

```css
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
```

理由：
- Tailwind 原生支持响应式网格
- 无需媒体查询，代码简洁

### 图片优化

**选择：原生 `loading="lazy"` + 固定宽高比**

实现要点：
- `<img loading="lazy">` 延迟加载
- `aspect-video` 固定 16:9 宽高比
- `object-cover` 裁剪填充

理由：
- 原生 lazy loading，无额外库
- 固定宽高比避免布局偏移（CLS）

## Risks / Trade-offs

### 性能风险：多张图片加载

**缓解策略：**
- 使用 `loading="lazy"` 延迟加载
- 图片使用 WebP 格式（如可能）
- 限制图片尺寸

### 布局偏移风险

**缓解策略：**
- 固定图片宽高比 `aspect-video`
- 使用 `object-cover` 裁剪

### 主题切换时卡片样式一致性

**缓解策略：**
- 明亮模式：`bg-white dark:bg-slate-800`
- 暗黑模式：`bg-slate-800`

## Migration Plan

无现有功能迁移，全新代码。

部署步骤：
1. 创建 ProjectSection 和 ProjectCard 组件
2. 更新 App.tsx 引入 ProjectSection，移除占位 section
3. 验证 Hero CTA 按钮锚点跳转
4. 测试响应式网格
5. 测试悬浮特效

回滚策略：删除 Projects 组件，恢复 App.tsx 占位 section 即可。

## Open Questions

无。所有技术决策已明确。

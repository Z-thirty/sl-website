## ADDED Requirements

### Requirement: 项目展示区域

项目展示区域 SHALL 在 Hero Section 下方显示，用于展示开发者的项目作品。

#### Scenario: 区域显示位置
- **GIVEN** 用户访问网站首页
- **WHEN** 页面加载完成
- **THEN** 项目展示区域显示在 Hero Section 下方
- **AND** 区域有足够的上下间距与 Hero 分隔

#### Scenario: 区域标题
- **GIVEN** 项目展示区域渲染
- **WHEN** 用户查看该区域
- **THEN** 显示区域标题（如 "我的项目" 或 "Projects"）
- **AND** 标题清晰可读

### Requirement: 项目卡片布局

项目展示区域 SHALL 使用响应式网格布局展示项目卡片。

#### Scenario: 桌面端布局
- **GIVEN** 用户在桌面端（屏幕宽度 >= 1024px）访问
- **WHEN** 项目展示区域渲染
- **THEN** 每行显示 3 个项目卡片
- **AND** 卡片之间有统一的间距

#### Scenario: 平板端布局
- **GIVEN** 用户在平板端（屏幕宽度 768px-1023px）访问
- **WHEN** 项目展示区域渲染
- **THEN** 每行显示 2 个项目卡片
- **AND** 卡片自适应宽度

#### Scenario: 移动端布局
- **GIVEN** 用户在移动端（屏幕宽度 < 768px）访问
- **WHEN** 项目展示区域渲染
- **THEN** 每行显示 1 个项目卡片
- **AND** 卡片宽度为 100%

#### Scenario: [Edge Case] 项目数量不足一行
- **GIVEN** 项目数量少于每行卡片数
- **WHEN** 项目展示区域渲染
- **THEN** 剩余位置留空
- **AND** 布局不崩坏

### Requirement: 项目卡片内容

每个项目卡片 SHALL 包含项目截图、名称、简介和 GitHub 链接。

#### Scenario: 卡片内容显示
- **GIVEN** 项目卡片渲染
- **WHEN** 用户查看卡片
- **THEN** 依次显示：项目截图、项目名称、项目简介、GitHub 链接
- **AND** 所有内容清晰可读

#### Scenario: 项目截图显示
- **GIVEN** 项目有截图 URL
- **WHEN** 项目卡片渲染
- **THEN** 卡片顶部显示项目截图
- **AND** 截图使用 `loading="lazy"` 延迟加载
- **AND** 截图有固定宽高比（如 16:9）

#### Scenario: [Edge Case] 项目截图缺失
- **GIVEN** 项目没有截图 URL
- **WHEN** 项目卡片渲染
- **THEN** 显示默认占位图或纯色背景
- **AND** 卡片布局不崩坏

#### Scenario: GitHub 链接点击
- **GIVEN** 用户点击项目卡片上的 GitHub 链接
- **WHEN** 点击事件触发
- **THEN** 在新标签页打开 GitHub 仓库链接
- **AND** 当前页面保持不变

#### Scenario: [Edge Case] GitHub 链接为空
- **GIVEN** 项目没有 GitHub 链接
- **WHEN** 项目卡片渲染
- **THEN** GitHub 链接不显示
- **AND** 卡片布局不崩坏

### Requirement: 卡片悬浮特效

项目卡片 SHALL 在鼠标悬浮时显示微交互效果。

#### Scenario: 桌面端悬浮效果
- **GIVEN** 用户在桌面端访问
- **WHEN** 鼠标悬浮在项目卡片上
- **THEN** 卡片显示轻微上移效果（translateY）
- **AND** 卡片显示阴影增强
- **AND** 过渡动画平滑（300ms）

#### Scenario: 移动端无悬浮效果
- **GIVEN** 用户在移动端访问
- **WHEN** 触摸项目卡片
- **THEN** 不显示悬浮特效
- **AND** 点击行为正常

#### Scenario: [Edge Case] 浏览器不支持 CSS transform
- **GIVEN** 用户使用不支持 `transform` 的旧浏览器
- **WHEN** 鼠标悬浮在项目卡片上
- **THEN** 仅显示阴影效果
- **AND** 不显示位移动画

### Requirement: 项目数量

项目展示区域 SHALL 至少展示 4 个项目。

#### Scenario: 最少项目数量
- **GIVEN** 配置了 4 个项目
- **WHEN** 项目展示区域渲染
- **THEN** 显示 4 个项目卡片
- **AND** 布局正确

#### Scenario: [Edge Case] 项目数量为零
- **GIVEN** 配置中没有项目
- **WHEN** 项目展示区域渲染
- **THEN** 显示空状态提示（如 "暂无项目"）
- **AND** 布局不崩坏

### Requirement: 主题适配

项目展示区域 SHALL 根据当前主题自动调整样式。

#### Scenario: 明亮模式样式
- **GIVEN** 当前主题为明亮模式
- **WHEN** 项目展示区域渲染
- **THEN** 卡片背景为白色
- **AND** 文字为深色

#### Scenario: 暗黑模式样式
- **GIVEN** 当前主题为暗黑模式
- **WHEN** 项目展示区域渲染
- **THEN** 卡片背景为深色
- **AND** 文字为浅色

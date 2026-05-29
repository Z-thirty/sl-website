## ADDED Requirements

### Requirement: 全屏首屏展示

Hero Section SHALL 占据视口 100% 高度，在页面顶部展示个人信息。

#### Scenario: 首屏正常渲染
- **WHEN** 用户访问网站首页
- **THEN** 在视口顶部显示全屏高度的 Hero Section
- **AND** 内容区域在屏幕中央垂直居中

#### Scenario: 移动端适配
- **WHEN** 用户在移动设备（屏幕宽度 < 768px）上访问
- **THEN** 内容区域使用较小的字号和间距
- **AND** CTA 按钮调整为纵向排列或堆叠

### Requirement: 个人信息展示

Hero Section SHALL 显示姓名、职业标签和一句话介绍。

#### Scenario: 正常显示个人信息
- **WHEN** Hero Section 渲染完成
- **THEN** 依次显示：姓名（大标题）、职业标签（徽章样式）、一句话介绍
- **AND** 文字与背景有足够的对比度（WCAG AA 标准）

#### Scenario: 信息缺失降级
- **WHEN** 配置中某些字段为空
- **THEN** 对应的元素不显示或使用默认文本
- **AND** 布局不崩坏

### Requirement: CTA 按钮跳转

Hero Section SHALL 提供至少一个 CTA 按钮，点击后跳转到指定区域。

#### Scenario: 点击按钮跳转
- **GIVEN** 用户在 Hero Section
- **WHEN** 用户点击 "查看项目" 按钮
- **THEN** 页面平滑滚动到 `#projects` 锚点位置
- **AND** 该锚点指向项目展示区域（Project Section）

#### Scenario: 键盘导航
- **GIVEN** 用户使用键盘访问 Hero
- **WHEN** 用户使用 Tab 键聚焦到 CTA 按钮
- **THEN** 按钮显示明显的焦点状态
- **AND** 按下 Enter 或 Space 键触发跳转

#### Scenario: 暗色模式下的按钮样式
- **GIVEN** 当前主题为暗黑模式
- **WHEN** Hero Section 渲染
- **THEN** CTA 按钮的颜色和阴影自动适配暗色主题

## MODIFIED Requirements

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

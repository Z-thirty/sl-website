## ADDED Requirements

### Requirement: 主题切换按钮

页面右上角 SHALL 提供一个固定的主题切换按钮。

#### Scenario: 显示切换按钮
- **WHEN** 页面加载完成
- **THEN** 右上角显示主题切换按钮（太阳/月亮图标）
- **AND** 按钮在滚动时保持固定位置
- **AND** 按钮有明显的悬停和点击状态

#### Scenario: 点击切换主题
- **WHEN** 用户点击主题切换按钮
- **THEN** 主题在明亮和暗黑之间切换
- **AND** `<html>` 元素的 class 在 `dark` 和空之间切换
- **AND** 主题偏好保存到 localStorage

#### Scenario: 键盘可访问性
- **WHEN** 用户使用 Tab 键聚焦到切换按钮
- **THEN** 按钮显示明显的焦点状态
- **AND** 按下 Enter 或 Space 键触发主题切换

### Requirement: 主题持久化

用户的主题选择 SHALL 保存到 localStorage，并在下次访问时恢复。

#### Scenario: 保存主题偏好
- **WHEN** 用户切换主题
- **THEN** 新主题保存到 localStorage 键 `theme`
- **AND** 值为 `light` 或 `dark`

#### Scenario: 恢复主题偏好
- **WHEN** 用户再次访问网站
- **THEN** 从 localStorage 读取 `theme` 值
- **AND** 如果存在，应用保存的主题
- **AND** 如果不存在，使用系统偏好（`prefers-color-scheme`）

#### Scenario: localStorage 不可用
- **WHEN** localStorage 不可用（如隐私模式）
- **THEN** 降级使用系统偏好（`prefers-color-scheme`）
- **AND** 主题切换按钮仍可工作（但不持久化）

### Requirement: 避免 FOUC（闪烁）

主题 SHALL 在页面渲染前就确定，避免闪烁。

#### Scenario: 首次加载无闪烁
- **WHEN** 用户首次访问网站
- **THEN** 在 `<html>` 元素渲染前就应用正确的主题 class
- **AND** 通过内联 script 在 `<head>` 中同步读取 localStorage
- **AND** 无视觉闪烁（从默认主题到实际主题的跳变）

#### Scenario: 系统偏好回退
- **WHEN** localStorage 中无保存的主题
- **THEN** 使用 `window.matchMedia('(prefers-color-scheme: dark)')` 检测系统偏好
- **AND** 应用系统偏好的主题

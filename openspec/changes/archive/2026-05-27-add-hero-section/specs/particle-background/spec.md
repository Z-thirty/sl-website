## ADDED Requirements

### Requirement: Canvas 粒子动画

背景 SHALL 使用 Canvas 渲染动态粒子效果，粒子之间有连线。

#### Scenario: 桌面端粒子渲染
- **WHEN** 用户在桌面设备（屏幕宽度 >= 768px）上访问
- **THEN** 渲染约 80 个粒子在背景中移动
- **AND** 粒子之间距离小于阈值时绘制连线
- **AND** 粒子响应鼠标位置，产生轻微排斥或吸引效果

#### Scenario: 移动端性能降级
- **WHEN** 用户在移动设备（屏幕宽度 < 768px）上访问
- **THEN** 粒子数量减少至约 30 个
- **AND** 降低连线阈值以减少绘制操作
- **AND** 动画帧率保持稳定（不掉帧）

#### Scenario: 尊重减少动画偏好
- **WHEN** 用户系统设置了 `prefers-reduced-motion: reduce`
- **THEN** 禁用粒子动画
- **AND** 降级为静态渐变背景

### Requirement: 窗口尺寸变化处理

Canvas SHALL 响应窗口尺寸变化并重新计算画布尺寸。

#### Scenario: 窗口 resize
- **WHEN** 用户调整浏览器窗口大小
- **THEN** Canvas 画布尺寸更新为新的窗口尺寸
- **AND** 粒子位置重新计算避免超出边界
- **AND** resize 事件经过 debounce 处理（100ms）

#### Scenario: 组件卸载清理
- **WHEN** 用户离开包含 Hero Section 的页面
- **THEN** Canvas 动画循环通过 `cancelAnimationFrame` 停止
- **AND** 事件监听器被移除
- **AND** 无内存泄漏

### Requirement: 主题适配

粒子颜色 SHALL 根据当前主题（明亮/暗黑）自动调整。

#### Scenario: 明亮主题粒子颜色
- **WHEN** 主题为明亮模式
- **THEN** 粒子颜色为深色系（如 slate/gray 600-800）
- **AND** 连线颜色半透明以保持可读性

#### Scenario: 暗黑主题粒子颜色
- **WHEN** 主题为暗黑模式
- **THEN** 粒子颜色为亮色系（如 cyan/blue 400-500）
- **AND** 连线颜色半透明以保持可读性

#### Scenario: 主题切换时颜色更新
- **WHEN** 用户切换主题
- **THEN** 粒子颜色在下一动画帧更新
- **AND** 无需重新初始化 Canvas

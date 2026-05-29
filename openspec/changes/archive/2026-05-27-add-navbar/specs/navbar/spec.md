## ADDED Requirements

### Requirement: 固定顶部导航栏

导航栏 SHALL 固定在页面顶部，滚动时保持可见。

#### Scenario: 导航栏固定显示
- **GIVEN** 用户访问网站首页
- **WHEN** 页面加载完成
- **THEN** 导航栏固定在视口顶部
- **AND** 向下滚动时导航栏保持在顶部
- **AND** 导航栏高度不超过 64px

#### Scenario: 响应式高度
- **GIVEN** 用户在移动端（屏幕宽度 < 768px）访问
- **WHEN** 导航栏渲染
- **THEN** 导航栏高度适当缩小
- **AND** 文字和链接大小适配移动端

#### Scenario: [Edge Case] 浏览器不支持 position: sticky
- **GIVEN** 用户使用不支持 `position: sticky` 的旧浏览器
- **WHEN** 页面滚动
- **THEN** 导航栏使用 `position: fixed` 降级方案
- **AND** 页面内容不被遮挡

### Requirement: Logo/品牌名显示

导航栏 SHALL 在左侧显示个人品牌标识。

#### Scenario: 显示品牌名
- **GIVEN** 导航栏渲染完成
- **WHEN** 页面加载完成
- **THEN** 左侧显示品牌名文字（如 "Your Name"）
- **AND** 字体大小适中，与导航链接协调

#### Scenario: 点击 Logo 回到顶部
- **GIVEN** 用户已滚动到页面中部
- **WHEN** 用户点击左侧品牌名
- **THEN** 页面平滑滚动到顶部（Hero Section）

#### Scenario: [Edge Case] Logo 文字为空
- **GIVEN** 配置中品牌名字段为空
- **WHEN** 导航栏渲染
- **THEN** Logo 区域不显示文字
- **AND** 布局不崩坏，导航链接正常显示

### Requirement: 导航链接

导航栏 SHALL 在右侧显示主要页面区域的锚点链接。

#### Scenario: 显示导航链接
- **GIVEN** 导航栏渲染完成
- **WHEN** 页面加载完成
- **THEN** 右侧依次显示"首页"、"项目"、"联系我"三个链接
- **AND** 链接文字清晰可读

#### Scenario: 点击链接平滑滚动
- **GIVEN** 用户在页面顶部
- **WHEN** 用户点击"项目"导航链接
- **THEN** 页面平滑滚动到 #projects section
- **AND** 滚动动画持续时间不超过 500ms

#### Scenario: 键盘导航
- **GIVEN** 用户使用键盘访问导航
- **WHEN** 用户使用 Tab 键聚焦导航链接
- **THEN** 链接显示明显的焦点状态
- **AND** 按下 Enter 键触发滚动跳转

#### Scenario: [Edge Case] 目标 section 不存在
- **GIVEN** 页面缺少 #projects section
- **WHEN** 用户点击"项目"导航链接
- **THEN** 页面滚动到底部（降级处理）
- **AND** 不显示错误信息

#### Scenario: [Edge Case] 导航链接数量为零
- **GIVEN** 配置中导航链接列表为空
- **WHEN** 导航栏渲染
- **THEN** 右侧不显示任何链接
- **AND** 布局不崩坏，Logo 正常显示

### Requirement: 背景模糊效果

导航栏 SHALL 在滚动时显示毛玻璃背景效果。

#### Scenario: 未滚动状态
- **GIVEN** 页面在顶部（未滚动）
- **WHEN** 导航栏渲染
- **THEN** 导航栏背景透明或与 Hero 背景融合

#### Scenario: 滚动后显示模糊背景
- **GIVEN** 页面已滚动超过 0px
- **WHEN** 导航栏渲染
- **THEN** 导航栏背景显示 `backdrop-blur` 效果
- **AND** 背景色半透明（支持亮/暗模式）

#### Scenario: 返回顶部隐藏模糊
- **GIVEN** 用户已滚动到页面中部
- **WHEN** 用户滚动回到顶部
- **THEN** 导航栏背景恢复透明

#### Scenario: [Edge Case] 浏览器不支持 backdrop-blur
- **GIVEN** 用户使用不支持 `backdrop-blur` 的旧浏览器
- **WHEN** 页面滚动
- **THEN** 导航栏显示半透明背景色作为降级
- **AND** 不显示模糊效果，但背景仍可见

### Requirement: 主题适配

导航栏 SHALL 根据当前主题（明亮/暗黑）自动调整样式。

#### Scenario: 明亮模式样式
- **GIVEN** 当前主题为明亮模式
- **WHEN** 导航栏渲染
- **THEN** 导航栏文字为深色
- **AND** 模糊背景为白色半透明

#### Scenario: 暗黑模式样式
- **GIVEN** 当前主题为暗黑模式
- **WHEN** 导航栏渲染
- **THEN** 导航栏文字为浅色
- **AND** 模糊背景为深色半透明

#### Scenario: 主题切换时样式更新
- **GIVEN** 用户在明亮模式下浏览
- **WHEN** 用户点击 ThemeToggle 切换到暗黑模式
- **THEN** 导航栏样式立即更新为暗黑模式样式
- **AND** 无需刷新页面

#### Scenario: [Edge Case] localStorage 不可用时主题切换
- **GIVEN** 浏览器隐私模式禁用 localStorage
- **WHEN** 用户点击主题切换按钮
- **THEN** 主题切换成功但不持久化
- **AND** 下次访问使用系统偏好

### Requirement: z-index 层级管理

导航栏 SHALL 具有正确的 z-index 层级。

#### Scenario: 层级关系正确
- **GIVEN** 页面包含导航栏、Hero 内容、ThemeToggle
- **WHEN** 所有组件渲染完成
- **THEN** 导航栏 z-index 高于 Hero 内容
- **AND** 导航栏 z-index 低于 ThemeToggle 按钮
- **AND** ThemeToggle 始终可点击

#### Scenario: 导航栏遮挡 Hero 内容
- **GIVEN** 用户滚动到 Hero Section
- **WHEN** 用户尝试点击 Hero 中的 CTA 按钮
- **THEN** CTA 按钮在导航栏下方时不可点击
- **AND** 滚动后按钮可正常点击

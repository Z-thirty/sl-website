## 1. 基础设施

- [x] 1.1 创建目录结构：`src/components/Navbar/`
- [x] 1.2 在 `src/index.css` 中添加 `html { scroll-behavior: smooth; }`

## 2. NavbarLogo 组件

- [x] 2.1 创建 `src/components/Navbar/NavbarLogo.tsx`
- [x] 2.2 实现品牌名显示（左侧）
- [x] 2.3 添加点击跳转到顶部（平滑滚动到 #hero）
- [x] 2.4 添加键盘可访问性（Tab 聚焦、Enter 触发）
- [x] 2.5 添加亮/暗模式样式

## 3. NavbarLinks 组件

- [x] 3.1 创建 `src/components/Navbar/NavbarLinks.tsx`
- [x] 3.2 实现"首页"、"项目"、"联系我"三个导航链接
- [x] 3.3 添加点击平滑滚动到对应 section（#hero, #projects, #contact）
- [x] 3.4 添加键盘可访问性（Tab 导航、Enter 触发）
- [x] 3.5 添加亮/暗模式样式

## 4. Navbar 主组件

- [x] 4.1 创建 `src/components/Navbar/Navbar.tsx`，设置固定顶部定位
- [x] 4.2 实现背景模糊效果（滚动检测 + `backdrop-blur`）
- [x] 4.3 设置 z-index 为 40（高于 Hero，低于 ThemeToggle）
- [x] 4.4 添加响应式样式（移动端适配）
- [x] 4.5 在 `Navbar.tsx` 中引入 NavbarLogo 和 NavbarLinks

## 5. 集成与测试

- [x] 5.1 在 `App.tsx` 中引入 Navbar 组件
- [x] 5.2 调整 Hero Section 的 padding-top（避免被 Navbar 遮挡）
- [x] 5.3 验证 z-index 层级（Navbar < ThemeToggle）
- [x] 5.4 验证平滑滚动跳转
- [x] 5.5 验证背景模糊效果
- [x] 5.6 验证亮/暗模式切换
- [x] 5.7 验证移动端响应式

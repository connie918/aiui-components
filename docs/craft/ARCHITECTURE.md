# Craft 技术结构

- Chromatic Metal 已进入 `cases.js`。唯一完整实现为 `public/craft/demos/chromatic-metal.html`，内嵌银蓝 WebP 和 AIUI MIT 许可，复制的 HTML 可离线独立运行。封面为该演示的 440 × 440 实际浏览器截图；用户提供的另一张背景图不再加载。
- `craft/lab/chromatic-metal/index.html` 与画廊均通过 iframe 复用唯一演示，独立查看页不再维护第二份按钮实现；其舞台为 440px 上限的 1:1 方形。按钮保留原生激活、`aria-pressed` 与 `selectionchange` 事件。
- `preview.aspectRatio` 同时用于封面和 iframe 的 CSS 比例，方形案例不依赖固定高度或尺寸消息；其余案例继续使用原高度协议。
- 用户已取消全部按钮动效。当前只渲染静态 WebP 材质与原生 button；删除 `material-flow.js`、WebGL canvas、帧循环、指针跟随、按压缩放及暂停/继续控件。选择与重置即时更新文字和 `aria-pressed`，保留 `selectionchange` 事件；不需要动态效果偏好分支。
- Vite 多入口：原 `index.html` 与 `craft/index.html` 分别进入组件目录与 Craft。Craft 不导入 `src/registry.js` 或原目录的演示组件；原目录也不导入 Craft 数据。
- `src/craft/main.jsx`：独立画廊、导航、语言、交互 iframe 与复制面板。沿用 Vercel Analytics，不改变现有组件 API 或 npm 导出。
- `src/craft/cases.js`：已批准案例的双语内容、Prompt、来源及静态路径。这里不嵌入完整实现代码。
- `public/craft/demos/*.html`：每条案例唯一的完整实现。保留嵌入资源与依赖许可声明，预览及复制请求同一个文件。
- `public/craft/posters/*.webp`：轻量封面。余额水波封面是 440 × 540 的实际浏览器截图。
- `public/craft/demos/balance-ripple.html`：唯一完整实现。Canvas 2D 生成显示与隐藏两张画面，WebGL 按实际触点在过渡期间渲染水波，连续点击从当前画面接续。键盘、减少动态效果和 WebGL 不可用时即时切换。文件内含演示数据和 MIT 许可，可离线运行，无第三方代码依赖。
- `src/craft/source.js`：按操作读取源码、去重请求、失败移除缓存、12 秒超时；校验响应含对应演示 root，避免路由回退被复制成源码。
- 复制写入在点击时启动；支持 Promise Blob 的浏览器可在读取源码时保留用户激活，失败回退到文本 API 与可选中的原文。
- 预览只在点击时创建，只有一个活动 iframe。使用 `allow-scripts` 沙箱，不授予同源权限；尺寸消息校验来源、类型与有限值，节点高度最多 4096px。
- Vercel 将 `/craft` 和 `/craft/` 指向独立 HTML，`/craft/` 下的公共资源不落入原站 SPA 回退。
- `.openai/hosting.json`、Worker 与原 Sites 测试保持不变，多入口构建仍保留原 Sites 打包文件。
- `scripts/export-portfolio-craft.mjs` 只导出封面和轻量元信息到作品集；不复制 Prompt、完整实现或运行时。

# Craft / 质感细节

Craft 是 AIUI Components 的独立案例画廊，地址为 `https://aiuicomponents.com/craft/`。主导航保留文档、组件、资源和关于四项。案例在本项目维护，作品集展示轻量封面并直链画廊。

| 要修改的内容 | 文件 |
| --- | --- |
| 双语 Prompt、标题、来源、批准记录 | `src/craft/cases.js` |
| 按钮案例的完整演示与复制代码 | `public/craft/demos/material-buttons.html` |
| 圆角案例的完整演示与复制代码 | `public/craft/demos/continuous-corners.html` |
| 节点案例的完整演示与复制代码 | `public/craft/demos/material-nodes.html` |
| 静态金属反光按钮的完整演示与复制代码 | `public/craft/demos/chromatic-metal.html` |
| 余额水波的完整演示与复制代码 | `public/craft/demos/balance-ripple.html` |
| 画廊布局、交互与语言切换 | `src/craft/main.jsx`、`src/craft/styles.css` |
| 轻量预览封面 | `public/craft/posters/*.webp` |
| 源码按需读取与复制回退 | `src/craft/source.js` |
| Chromatic Metal 独立查看入口（复用同一演示） | `src/craft/experiments/chromatic-metal/`、`craft/lab/chromatic-metal/index.html` |

## 维护规则

- 只收录 Connie 明确批准的案例。当前为 `material-buttons`、`continuous-corners`、`chromatic-metal`、`material-nodes`、`balance-ripple`。通知堆叠、数字滚动仍是推荐候选。
- 每条案例只维护一份完整 HTML，演示与代码复制使用同一个 URL。效果变更后同步更新预览封面。
- Prompt 保留中英文；代码与来源默认折叠，直接复制无需展开。
- 新增案例需记录来源、适用场景、边界与依赖；区分设计参考和第三方源码，不将未核对许可的代码迁入。
- Craft 案例不自动变成 npm 包组件，不改变现有组件目录数量、API 或许可证归属。
- 作品集不是第二份实现源。需要同步封面与入口时，运行 `npm run craft:export-portfolio`，默认导出到相邻的 `connie-portfolio`；可用 `-- --portfolio /path/to/project` 指定目录。

## 本地查看

运行 `npm run dev`，访问终端给出的地址加 `/craft/?lang=zh`。正常构建使用 `npm run build`，与原站共用发布项目，不另开 SubMate 站点。

- [需求](PRODUCT.md)
- [设计](DESIGN_SYSTEM.md)
- [技术](ARCHITECTURE.md)
- [决策](DECISIONS.md)
- [状态](STATUS.md)

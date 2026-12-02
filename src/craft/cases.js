// Approved Craft cases. Maintain prompts and metadata here; demos live in public/craft/demos.
export const craftCases = [
  {
    "slug": "material-buttons",
    "approvedOn": "2026-10-30",
    "category": "interaction",
    "title": {
      "zh": "让按钮有材质，也有手感",
      "en": "Buttons with a sense of material"
    },
    "summary": {
      "zh": "石墨磨砂与暖白陶瓷两种表面，把细颗粒、边缘反光和按压反馈连成一个完整的小交互。",
      "en": "Graphite and warm ceramic surfaces bring together fine grain, edge reflections, and a tactile press response."
    },
    "scenario": {
      "zh": "适合确认、选择等关键操作。移入按钮、缓慢移动，再按住和松开，感受表面光照与受力的变化。这里的按钮只作交互演示。",
      "en": "Designed for considered actions such as confirming or choosing. Hover, move slowly, then press and release to explore the lighting and depth. The buttons are interactive demonstrations only."
    },
    "preview": {
      "kind": "interactive",
      "src": "/craft/demos/material-buttons.html",
      "alt": {
        "zh": "石墨磨砂与暖白陶瓷按钮交互演示",
        "en": "Interactive graphite and ceramic buttons"
      },
      "poster": "/craft/posters/material-buttons.webp",
      "initialHeight": 429,
      "posterWidth": 440,
      "posterHeight": 429,
      "rootId": "sculpted-button-material"
    },
    "points": [
      {
        "zh": "材质先有层次。深色用固定的微细颗粒、渐变描边和较深的侧壁；浅色用暖白曲面、细亮边和内侧柔影。文字始终保持清晰。",
        "en": "Build the material in layers. Graphite uses static micrograin, a graduated rim, and a deeper sidewall. Ceramic uses warm curvature, a fine highlight, and a soft inner shade. Labels remain clear."
      },
      {
        "zh": "悬停时，局部反光随指针移动。深色点阵以 7px 间距柔和浮现，靠近指针的区域更亮；移开后从边缘向内收走，约 0.7 秒完全淡去。",
        "en": "Local reflections follow the pointer. A 7px dot lattice appears on graphite, with brighter dots near the pointer. On exit, it retreats from the perimeter inward, disappearing in about 0.7 seconds."
      },
      {
        "zh": "按下时整体缩至 96%，表面向下压，外部阴影收紧，内侧阴影加深。按下约 100–150ms，松开约 150ms 回位；快速反复操作会从当前状态接续。",
        "en": "Pressing scales the button to 96%, lowers the face, tightens the outer shadow, and deepens the inner shade. Press feedback takes roughly 100–150ms; release settles in about 150ms. Rapid changes retarget from the current state."
      },
      {
        "zh": "不同输入各有合适的反馈。键盘保留焦点与按压状态；触屏没有粘住的悬停。减少动态效果模式下，保留柔和明暗变化，去掉跟随倾斜和缩放。",
        "en": "Adapt the feedback to the input. Keyboard use keeps focus and press feedback; touch avoids sticky hover. Reduced motion keeps gentle light changes while removing pointer tilt and scaling."
      }
    ],
    "boundary": {
      "zh": "这组参数属于本次演示的设计选择。用于密集、高频操作时，可减弱纹理和光照，并按实际按钮尺寸调整。复制的 HTML 可独立运行，也可以交给 AI 适配到已有组件。",
      "en": "These parameters are choices for this demonstration. For dense or frequent actions, soften the texture and lighting and adjust for the actual control size. The copied HTML runs independently and can also be adapted to existing components."
    },
    "provenance": {
      "zh": "视觉起点来自用户提供的 keviduk 按钮参考图。磨砂与陶瓷材质、悬停点阵、局部光照及按压手感是本次迭代的设计延展。",
      "en": "The visual starting point is keviduk's button reference supplied by Connie. The graphite and ceramic finishes, hover dots, local lighting, and press feedback were developed through this iteration."
    },
    "prompt": {
      "zh": "请把这组石墨磨砂与暖白陶瓷按钮的材质和手感，适配到当前项目中我指定的按钮。参考附带的可运行 HTML，保留项目已有的业务逻辑、组件 API 和视觉语言。\n\n1. 石墨表面使用细微、静止的磨砂颗粒，叠加渐变描边和较深侧壁。暖白陶瓷使用柔和曲面、细亮边、暖灰侧壁与很轻的内侧阴影。保持文字对比度。\n2. 桌面悬停时，局部反光随指针缓慢移动，表面仅做约 1° 的微小倾斜。陶瓷的亮部和柔影分开变化。\n3. 深色按钮悬停出现细小点阵，间距约 7px、直径约 1.2px，靠近指针更亮。移开时从边缘向内柔和退去，约 0.7 秒结束。快速移入移出要从当前进度接续。\n4. 按下整体缩至 0.96，向下约 1px，表面再压入约 1–1.5px；收紧外阴影，加深内阴影。按下约 100–150ms，松开约 150ms，使用 cubic-bezier(0.23, 1, 0.32, 1)。\n5. 只在精细指针上启用悬停跟随；保留触屏按压、键盘操作、可见焦点和禁用状态。减少动态效果时保留明暗反馈，去掉倾斜、缩放和分散延迟。\n6. 演示画布使用 #0A0A0A。复用已有工具，不引入额外库；不要把演示中的 Accept/Reject 行为直接替换真实业务。\n\n优先动画 transform 与 opacity，颗粒纹理静态生成，指针更新合并到 requestAnimationFrame。先完成指定组件，再验证实际操作、快速中断、键盘、触屏和减少动态效果。",
      "en": "Adapt the material and tactile feedback of these graphite and warm ceramic buttons to the buttons I name in this project. Use the runnable HTML as a reference and preserve existing business behavior, component APIs, and visual language.\n\n1. Graphite has subtle static micrograin, a graduated rim, and a deeper sidewall. Warm ceramic has gentle curvature, a fine highlight, a warm gray sidewall, and a soft inner shade. Keep labels readable.\n2. On desktop hover, local reflections follow the pointer and the face tilts by only about one degree. Ceramic highlights and soft shading move separately.\n3. Reveal a small dot lattice on graphite: approximately 7px spacing and 1.2px dots, brighter near the pointer. On exit, retreat gently from the perimeter inward over about 0.7 seconds. Rapid re-entry should continue from the current state.\n4. Press to scale 0.96 and move down about 1px, with another 1–1.5px of face compression. Tighten the outer shadow and deepen the inner shade. Use roughly 100–150ms for press and 150ms for release with cubic-bezier(0.23, 1, 0.32, 1).\n5. Enable hover tracking only for fine pointers. Preserve touch presses, keyboard input, visible focus, and disabled states. For reduced motion, retain light feedback and remove tilt, scaling, and staggered delays.\n6. Use #0A0A0A for the demonstration canvas. Reuse existing helpers without adding a library. Keep the demonstration's Accept/Reject actions separate from real business behavior.\n\nPrefer transform and opacity animation, generate grain once, and coalesce pointer updates with requestAnimationFrame. Change only the named components and verify normal use, rapid interruptions, keyboard, touch, and reduced motion."
    },
    "implementation": {
      "filename": "material-buttons.html",
      "language": "HTML · CSS · JavaScript",
      "sourcePath": "craft/demos/material-buttons.html"
    },
    "sources": [
      {
        "title": {
          "zh": "视觉参考 · keviduk",
          "en": "Visual reference · keviduk"
        },
        "url": "https://x.com/keviduk/status/2115445879725256843/video/1"
      }
    ]
  },
  {
    "slug": "continuous-corners",
    "approvedOn": "2026-10-30",
    "category": "visual",
    "title": {
      "zh": "让转角自然地弯过去",
      "en": "Corners that ease into the curve"
    },
    "summary": {
      "zh": "在相同尺寸、半径与材质下，对比普通圆弧和连续曲率的 Web 近似。",
      "en": "Compare circular corners and a continuous-curvature web approximation at the same size, radius, and finish."
    },
    "scenario": {
      "zh": "适合卡片、按钮、输入框等界面表面的圆角精修。调节共同半径，或展开四倍转角对比并叠加轮廓，观察曲线变化。",
      "en": "Refine cards, buttons, inputs, and other interface surfaces. Adjust the shared radius or open the four-times corner detail and overlay the contours."
    },
    "preview": {
      "kind": "interactive",
      "src": "/craft/demos/continuous-corners.html",
      "alt": {
        "zh": "普通圆角与连续圆角的紧凑交互对比",
        "en": "Compact interactive comparison of circular and continuous corners"
      },
      "poster": "/craft/posters/continuous-corners.webp",
      "initialHeight": 303,
      "posterWidth": 440,
      "posterHeight": 303,
      "rootId": "continuous-corners"
    },
    "points": [
      {
        "zh": "两侧只改变曲线。尺寸、圆角范围、填色、高光、阴影和按压反馈保持一致，避免把材质差异误认为形状差异。",
        "en": "Change only the contour. Both samples share their size, corner extent, fill, highlights, shadows, and press response."
      },
      {
        "zh": "连续曲率让直边进入转角时更平缓。这里使用 superellipse(1.25) 对应的曲线作 Web 近似，并非复刻 SwiftUI 的底层路径。",
        "en": "Continuous curvature softens the transition from a straight edge. This demonstration approximates it with the curve corresponding to superellipse(1.25), rather than reproducing SwiftUI's underlying path."
      },
      {
        "zh": "默认只显示紧凑样块与半径滑块。四倍放大和轮廓叠加按需展开，复制 Prompt 与代码仍在案例角落。",
        "en": "The default view keeps small samples and a shared radius control. Magnification and contour overlays open on demand; prompt and code copying stay in the case corner."
      }
    ],
    "boundary": {
      "zh": "1.25 是可调整的 Web 视觉近似参数，不是 Apple 公布的官方曲线参数。嵌套圆角的半径相减只适合等距且边缘对应的表面，仍需视觉校准；圆形与胶囊不应统一替换。",
      "en": "1.25 is an adjustable web approximation, not an official Apple curve parameter. Subtracting an inset from a radius is only a starting point for evenly nested, corresponding surfaces; refine optically and preserve circles and pills."
    },
    "provenance": {
      "zh": "根据用户提供的 Kubai087 连续圆角参考及 Apple 文档制作。使用 SVG 数学曲线，使未支持 CSS corner-shape 的浏览器也能显示对比。",
      "en": "Developed from Connie's Kubai087 reference and Apple's documentation. SVG geometry keeps the comparison visible in browsers without CSS corner-shape support."
    },
    "prompt": {
      "zh": "请精修【填写组件名称】的圆角，让轮廓接近 Apple 连续圆角的柔和、自然感。保留现有布局、颜色和交互。\n\n1. 连续曲率：让直边进入转角时平缓弯曲，避免明显的圆弧接头。圆角大小与组件尺寸协调，不要只通过增大 radius 实现。\n\n2. 内外协调：对等距嵌套、边缘相互对应的容器，以“内圆角 ≈ max(0, 外圆角 − 内缩距离)”为起点，再根据实际轮廓微调。例如外圆角 20px、内缩 12px，内圆角从 8px 开始。不要将公式套在所有子元素上。\n\n3. 统一轮廓：背景、边框、高光、阴影和内容裁切保持一致，检查伪元素、悬停、按下与聚焦状态，避免角落露底、描边变厚和阴影断开。保留焦点提示与点击区域，圆形节点、滑块和胶囊控件保持原有形状。\n\n4. 按平台实现：SwiftUI 优先使用 RoundedRectangle(cornerRadius: ..., style: .continuous)。Web 优先复用项目现有的平滑圆角方案；否则用 @supports 渐进增强 corner-shape: superellipse(1.25)，保留普通 border-radius 回退。1.25 只是可调的 Web 视觉近似，不是 Apple 官方曲线参数。不要为此引入大型依赖。\n\n5. 方便复用：将圆角与内缩距离整理为少量设计变量。在实际显示尺寸和窄屏中检查曲线、间距、裁切与交互状态。",
      "en": "Refine the corners of [component names] to feel soft and natural, inspired by Apple's continuous corners. Keep the current layout, colors and behavior.\n\n1. Continuous curvature: ease smoothly from straight edges into each corner. Avoid an obvious circular-arc join. Choose radii for the component's size rather than simply increasing every radius.\n\n2. Nested corners: for evenly inset surfaces whose corresponding edges align, start with inner radius ≈ max(0, outer radius − inset), then refine optically. For example, a 20px outer radius with a 12px inset starts at 8px inside. Do not apply this formula to every child.\n\n3. One contour: align backgrounds, borders, highlights, shadows and clipping. Check pseudo-elements, hover, press and focus states for leaks, heavy corners or broken shadows. Preserve focus indicators and hit areas. Keep circles, slider thumbs and pills in their intended shapes.\n\n4. Match the platform: in SwiftUI, prefer RoundedRectangle(cornerRadius: ..., style: .continuous). On the web, reuse the project's existing smooth-corner solution. Otherwise progressively enhance with corner-shape: superellipse(1.25) inside @supports, keeping a normal border-radius fallback. Treat 1.25 as an adjustable visual approximation, not Apple's official curve. Avoid adding a large dependency.\n\n5. Reuse: centralize a small set of radius and inset tokens. Verify curves, spacing, clipping and interaction states at actual display sizes and on narrow screens."
    },
    "implementation": {
      "filename": "continuous-corners.html",
      "language": "HTML · CSS · JavaScript",
      "sourcePath": "craft/demos/continuous-corners.html"
    },
    "sources": [
      {
        "title": {
          "zh": "视觉参考 · Kubai087",
          "en": "Visual reference · Kubai087"
        },
        "url": "https://x.com/Kubai087/status/2115469767650021796"
      },
      {
        "title": {
          "zh": "Apple · 连续圆角",
          "en": "Apple · continuous corners"
        },
        "url": "https://developer.apple.com/documentation/swiftui/roundedcornerstyle/continuous"
      },
      {
        "title": {
          "zh": "Chrome · corner-shape 实现",
          "en": "Chrome · implementing corner-shape"
        },
        "url": "https://developer.chrome.com/blog/implementing-corner-shape"
      }
    ]
  },
  {
    "slug": "chromatic-metal",
    "approvedOn": "2026-11-02",
    "category": "material",
    "title": { "zh": "静态金属反光按钮", "en": "Static chromatic metal button" },
    "summary": {
      "zh": "银蓝与暖银反光、细颗粒和薄亮边，在紧凑胶囊中保留清晰的材质层次。",
      "en": "Cool silver-blue and warm reflections, fine grain, and a thin bright rim give a compact capsule a tangible surface."
    },
    "scenario": {
      "zh": "适合低频选择或强调操作。点击选择，再次点击取消；键盘可使用 Enter 或空格。材质、背景和按压均无动效。",
      "en": "For considered selection or accent actions. Click to select and again to clear; Enter and Space work too. The surface and press states remain still."
    },
    "preview": {
      "kind": "interactive",
      "src": "/craft/demos/chromatic-metal.html",
      "alt": { "zh": "方形深色画布中的静态银蓝金属 Select 按钮", "en": "A compact static silver-blue Select button on a square dark canvas" },
      "poster": "/craft/posters/chromatic-metal.webp",
      "initialHeight": 440,
      "aspectRatio": "1 / 1",
      "posterWidth": 440,
      "posterHeight": 440,
      "rootId": "chromatic-metal"
    },
    "points": [
      { "zh": "1:1 深色画布，按钮最大宽约 240px，保留充足留白。", "en": "A square dark canvas, a button up to 240px wide, and generous space around it." },
      { "zh": "材质保持静态，只通过文字和 aria-pressed 即时反映选择状态。", "en": "The material stays still; text and aria-pressed reflect selection immediately." }
    ],
    "boundary": {
      "zh": "视觉参考：用户提供的 @benjaminUXI 按钮图；材质贴图由 AI 生成，代码独立实现。未迁移第三方源码，也不是原参考工具的实时金属滤镜。HTML 已内嵌贴图，可独立保存运行。",
      "en": "Visual reference: Connie's supplied @benjaminUXI button image. The texture is AI-generated and the code is independently implemented. No third-party source was migrated; this is not the reference tool's live metal filter. The HTML embeds its texture and runs independently."
    },
    "provenance": {
      "zh": "从用户提供的 Chromatic Metal 参考发展而来。用户确认取消所有动效、缩小按钮，并以 1:1 深色画布收录 Craft。",
      "en": "Developed from the supplied Chromatic Metal reference. Connie approved a smaller button, no motion, and a square dark canvas for the Craft gallery."
    },
    "prompt": {
      "zh": "请将附带 HTML 中的静态金属反光按钮适配到当前项目指定位置，保留已有业务逻辑与组件 API。\n\n使用约 240px 宽的紧凑胶囊比例，保留银蓝和暖银反光、细颗粒、薄亮边与清晰白色文案。展示背景为 1:1 的 #0A0A0A 深色画布，按钮居中，四周留白。\n\n材质、反光、鼠标移入和按压均不要动画、位移、倾斜或缩放。点击切换 Select / Selected，支持原生 Enter 和空格激活，使用 aria-pressed 表达状态，焦点使用中性细环。\n\n参考实现已内嵌材质图，复制后可独立运行；不要用页面截图替代按钮。保留 @benjaminUXI 的视觉参考归属与 AIUI 代码许可，说明贴图为 AI 生成，未迁移第三方代码。",
      "en": "Adapt the static chromatic metal button in the attached HTML to the specified place in the current project, preserving its existing business logic and component API.\n\nUse a compact capsule up to about 240px wide, cool silver-blue and warm reflections, fine grain, a thin bright rim, and clear white text. Center it on a square #0A0A0A canvas with generous space.\n\nDo not animate the material, reflections, hover, or press; do not translate, tilt, or scale on interaction. Toggle Select / Selected on click, support native Enter and Space, expose aria-pressed, and use a quiet neutral focus ring.\n\nThe reference HTML embeds the texture and runs independently. Keep the button as a real control rather than a screenshot. Preserve the @benjaminUXI visual credit and AIUI code license, noting the AI-generated texture and independent code implementation."
    },
    "implementation": { "filename": "chromatic-metal.html", "language": "HTML · CSS · JavaScript", "sourcePath": "craft/demos/chromatic-metal.html" },
    "sources": []
  },
  {
    "slug": "material-nodes",
    "approvedOn": "2026-10-30",
    "category": "interaction",
    "title": {
      "zh": "节点参数卡与细连线",
      "en": "Material nodes and quiet connections"
    },
    "summary": {
      "zh": "用中性黑卡片、细腻边缘和轻量连线组织参数，让复杂工作流仍然清晰、可触。",
      "en": "Neutral black cards, delicate edges, and quiet connections keep a parameter workflow clear and tactile."
    },
    "scenario": {
      "zh": "适合节点编辑器、工作流工具与参数面板。可拖动卡片、断开和重连端口、调整参数，再更新或放大本地示例图。",
      "en": "For node editors, workflow tools, and parameter panels. Drag cards, disconnect and reconnect ports, adjust settings, then update or enlarge the local sample."
    },
    "preview": {
      "kind": "interactive",
      "src": "/craft/demos/material-nodes.html",
      "alt": {
        "zh": "黑色参数节点卡、弱化连线与陶瓷雕塑预览的交互演示",
        "en": "Interactive black parameter nodes, subtle connections, and a ceramic sculpture preview"
      },
      "layout": "wide",
      "maxHeight": 4096,
      "poster": "/craft/posters/material-nodes.webp",
      "initialHeight": 837,
      "posterWidth": 1280,
      "posterHeight": 837,
      "rootId": "node-material-demo"
    },
    "points": [
      {
        "zh": "卡片使用中性灰黑渐变，细高光在上缘逐渐减弱，阴影分层而不泛蓝。标题直接与内容左侧对齐，不加银色图标。",
        "en": "Neutral graphite gradients combine fading upper-edge highlights and layered shadows without a blue cast. Titles align directly with content, without silver icon badges."
      },
      {
        "zh": "外框 20px、内缩 12px、内部容器 8px 圆角作为本例起点；按钮、输入槽与图像框的轮廓相互协调。材质球使用简洁的径向渐变。",
        "en": "This example starts with a 20px outer radius, 12px inset, and 8px inner radius. Buttons, input wells, and image frames share a coherent contour; the material sphere uses a simple radial gradient."
      },
      {
        "zh": "连线与端口在静止时保持克制。拖线时只显示一条临时路径，接近正确端口才轻微提示；可见端点小，点击与触摸范围仍足够。",
        "en": "Connections and ports stay quiet at rest. Rewiring shows one temporary path with a subtle cue near a matching port. Small visible endpoints retain larger effective hit areas."
      },
      {
        "zh": "白色按钮的底座与表面分开处理，按压时表面下沉、阴影收紧。卡片拖动、键盘移动、Esc 取消、缺少连接时禁用等状态都有反馈。",
        "en": "Separate the white button's base and face so the face compresses and its shadow tightens. Card dragging, keyboard movement, Escape cancellation, and disconnected-input states all have feedback."
      }
    ],
    "boundary": {
      "zh": "演示为本地交互，不调用图像生成服务。Generate/Rerun 只更新已有陶瓷示例图的裁切与显示参数。复制的 HTML 包含图像和图标，可独立运行；适配真实项目时保留已有节点模型与业务逻辑。",
      "en": "This is a local interaction demo with no image-generation service. Generate/Rerun only update the existing ceramic sample's crop and display settings. The copied HTML includes its image and icons and runs independently. Preserve the existing graph model and business behavior when adapting it."
    },
    "provenance": {
      "zh": "根据用户提供的节点界面视频与截图迭代。最终版使用渐变材质球和本次 AI 生成的陶瓷雕塑静物图；不代表参考作者的实现代码。操作图标来自项目已有的 Lucide。",
      "en": "Iterated from the node-interface video and screenshots supplied by Connie. The final version uses a gradient material sphere and an AI-generated ceramic still life. It does not reproduce the reference author's implementation code. Action icons come from the project's existing Lucide library."
    },
    "prompt": {
      "zh": "请把附带演示中「黑色节点参数卡＋细连线」的视觉与交互，适配到当前项目中我指定的节点编辑器或参数面板。先复用项目已有的节点、拖拽、连线与状态管理工具，保留业务数据和组件 API。\n\n1. 画布用 #0A0A0A，点阵很弱。卡片保持中性黑，使用约 #232323 到 #111111 的渐变、逐渐减弱的上缘细高光和分层柔影，避免泛蓝或发光。标题与内容左侧对齐，不加装饰图标。\n2. 本例外圆角 20px、内缩 12px、内部容器圆角 8px，可按项目尺寸调整。按钮、输入槽、高光、边框和裁切保持一致；圆形端口与材质球保持正圆。模型缩略图用简洁的中性灰径向渐变球。\n3. 白色主按钮使用稳定底座、独立表面与柔和连续渐变，避免中间生硬的亮暗分割。按下表面轻微下沉、整体缩到约 0.96，阴影收紧；快速按放能自然接续，键盘与禁用状态有清晰反馈。\n4. 贝塞尔连线约 0.85px、低对比灰色、透明度约 0.65，端点以短直段接入。端口可见外圈约 11px、中心约 7px，保持精细；实际操作范围至少 28px，触屏约 44px。悬停或聚焦时再轻微提亮，不加持续流光。\n5. 拖动卡片时紧跟指针并保持抓取偏移，连线实时更新。拖线时隐藏原路径，只保留一条临时线；接近匹配端口时轻微吸附提示，鼠标约 20px、触屏约 28px。接错端口、Esc 或取消手势应恢复原连接。\n6. 保留键盘移动卡片、端口选择和连接、可见焦点、缺少必要连接时的禁用状态。窄屏纵向排列并重新计算端口位置，连线不穿过内容，所有节点都能完整浏览。\n7. 示意图使用黑底陶瓷静物。本地演示只更新已有样图，不能假装调用了真实 AI 服务；真实项目沿用已有接口与任务状态。\n\n用 transform 移动卡片，指针更新合并到 requestAnimationFrame。减少动态效果时保留静态状态与明暗反馈。完成后检查拖动、断连与重连、取消、键盘、触屏、缩放和窄屏裁切。",
      "en": "Adapt the attached black parameter-node and subtle-connection demo to the node editor or parameter panel I name. Reuse the project's existing graph, drag, connection, and state-management helpers. Preserve business data and component APIs.\n\n1. Use a #0A0A0A canvas with a very faint dot grid. Keep cards neutral black, with a gradient around #232323 to #111111, a fading thin upper-edge highlight, and layered soft shadows. Avoid blue casts or glow. Align titles with content without decorative header icons.\n2. This example starts at a 20px outer radius, 12px inset, and 8px inner radius; adapt to the project's scale. Keep button faces, wells, highlights, borders, and clipping coherent. Preserve circular ports and the simple neutral radial-gradient material sphere.\n3. Give the white primary button a stable base and separate face with a smooth gradient, without a harsh middle band. On press, compress the face slightly, scale to about 0.96, and tighten shadows. Support rapid press/release, keyboard feedback, and disabled states.\n4. Keep Bezier connections around 0.85px, low-contrast gray, and 0.65 opacity, with short straight socket leads. Visible port collars are about 11px with 7px centers, while effective hit areas remain at least 28px, or about 44px on touch. Brighten gently on hover or focus; avoid looping light effects.\n5. Drag cards with direct pointer tracking and the original grab offset, updating connections live. During rewiring, hide the old path and show only one temporary line. Give subtle snap feedback near the matching port, around 20px for a mouse or 28px for touch. Wrong targets, Escape, or gesture cancellation restore the original connection.\n6. Preserve keyboard card movement, port selection and connection, visible focus, and disabled actions when required inputs are missing. Stack nodes on narrow screens, recalculate port geometry, keep lines outside content, and make every node fully accessible.\n7. Use a ceramic still life on black as the sample. A local demo may update an existing sample but must not imply a real AI request. In the actual product, keep existing APIs and task states.\n\nMove cards with transforms and coalesce pointer updates with requestAnimationFrame. Reduced motion keeps static state and light feedback. Verify dragging, disconnection and reconnection, cancellation, keyboard, touch, zoom, and narrow-screen clipping."
    },
    "implementation": {
      "filename": "material-nodes.html",
      "language": "HTML · CSS · JavaScript",
      "sourcePath": "craft/demos/material-nodes.html"
    },
    "sources": [
      {
        "title": {
          "zh": "节点界面参考",
          "en": "Node interface reference"
        },
        "url": "https://x.com/i/status/2115462341261402428"
      },
      {
        "title": {
          "zh": "Apple · 连续圆角",
          "en": "Apple · continuous corners"
        },
        "url": "https://developer.apple.com/documentation/swiftui/roundedcornerstyle/continuous"
      },
      {
        "title": {
          "zh": "Lucide · 操作图标",
          "en": "Lucide · action icons"
        },
        "url": "https://lucide.dev/license"
      }
    ]
  },
  {
    "slug": "balance-ripple",
    "approvedOn": "2026-11-10",
    "category": "interaction",
    "title": {
      "zh": "用水波隐藏余额",
      "en": "Balance Ripple"
    },
    "summary": {
      "zh": "水波从点按位置传开，扫过的余额、曲线和底色一同切换。",
      "en": "A ripple spreads from the tap, switching the balance, chart, and background as it passes."
    },
    "scenario": {
      "zh": "适合余额或其他敏感数据的显隐切换。点按卡片上不同位置，对比波纹的起点与方向。",
      "en": "Use this for showing and hiding a balance or other sensitive figures. Tap different points on the card to compare where the wave begins."
    },
    "preview": {
      "kind": "interactive",
      "src": "/craft/demos/balance-ripple.html",
      "alt": {
        "zh": "墨绿色余额卡片，可点按隐藏或显示余额",
        "en": "Forest-green balance card with a tap-to-hide ripple"
      },
      "poster": "/craft/posters/balance-ripple.webp",
      "initialHeight": 540,
      "aspectRatio": "440 / 540",
      "posterWidth": 440,
      "posterHeight": 540,
      "rootId": "balance-ripple-demo"
    },
    "points": [
      {
        "zh": "使用卡片内的实际点按坐标作为起点。波前沿半径向外传播，附近的文字与曲线短暂弯折，幅度逐渐衰减。",
        "en": "Start at the actual point of contact. A radial wave briefly bends nearby text and the chart, then loses amplitude as it spreads."
      },
      {
        "zh": "用同一道波前切换余额、涨跌数字、图表和背景。隐藏态保留卡片轮廓和账户标签，用圆点占据数字原来的位置。",
        "en": "Use one wavefront to switch the amount, change figures, chart, and background. In the hidden state, keep the card and account labels in place and replace figures with dots."
      },
      {
        "zh": "连续点按从当前画面反向切换。键盘、减少动态效果和 WebGL 不可用时即时切换。",
        "en": "Rapid taps reverse from the current frame. Keyboard activation, reduced motion, and unavailable WebGL use an instant state change."
      }
    ],
    "boundary": {
      "zh": "使用演示数据。可复制的 HTML 内含绘制与交互，可离线运行。接入真实产品时，继续沿用现有的余额显隐与隐私逻辑。",
      "en": "Uses sample data. The copied HTML includes all drawing and interaction logic and runs offline. Keep your product's existing balance visibility and privacy logic when adapting it."
    },
    "provenance": {
      "zh": "视觉和交互参考 T. Costa 分享的 Wealthsimple Metal 水波。此演示是独立实现的 WebGL 版本。",
      "en": "The visual and interaction reference is Wealthsimple's Metal ripple, shared by T. Costa. This demo is an independent WebGL implementation."
    },
    "prompt": {
      "zh": "请给我指定的余额卡片加上参考演示的水波显隐切换。复用现有的余额组件、图表、样式和隐私状态，保留金额格式、业务逻辑和已有控件。\n\n从鼠标或触屏实际点按的位置发出一道向外传播的波。用衰减的正弦位移轻微折射波前附近的像素，让金额、涨跌幅、曲线与卡片底色随同一条边界切换。隐藏态用圆点替代敏感数字，保持卡片大小与标签位置。\n\n连续点按从当前画面切换到新目标。只在过渡期间绘制帧。支持原生键盘激活、清晰焦点和可读的显隐状态。减少动态效果或着色器不可用时即时切换。接入真实数据时，按产品已有隐私规则处理视觉与辅助技术中的敏感读数。",
      "en": "Add the reference ripple to the balance card I specify. Reuse the existing balance component, chart, styles, and privacy state. Preserve amount formatting, business behavior, and existing controls.\n\nStart an outward wave at the exact mouse or touch position. Apply a damped sine displacement near the wavefront so the amount, change figures, chart, and card background switch along the same moving boundary. In the hidden state, replace sensitive figures with dots while keeping the card size and labels in place.\n\nOn rapid taps, continue from the current frame toward the new target. Render only during the transition. Keep native keyboard activation, a visible focus indicator, and an accessible visibility state. Switch instantly with reduced motion or when shaders are unavailable. Apply the product's privacy rules to sensitive values in both the visual and accessible presentation."
    },
    "implementation": {
      "filename": "balance-ripple.html",
      "language": "HTML · CSS · JavaScript · WebGL",
      "sourcePath": "craft/demos/balance-ripple.html"
    },
    "sources": [
      {
        "title": {
          "zh": "动效参考 · T. Costa / Wealthsimple",
          "en": "Motion reference · T. Costa / Wealthsimple"
        },
        "url": "https://x.com/tcosta/status/2119911774019350838"
      }
    ]
  }
];

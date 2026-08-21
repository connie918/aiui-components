import {
  ChatComposer,
  ChatWorkspace,
  CodeBlock,
  Citations,
  ContextCards,
  ExpandableTabsDemo,
  Flowchart,
  InsightCards,
  FilterTable,
  LoadingStates,
  TetrisLoaderDemo,
  MessageScroller,
  MorphingSearch,
  PromptInput,
  PromptBar,
  ProgressControls,
  RecommendationCard,
  RecordsTable,
  SearchList,
  SelectionActions,
  SidebarNav,
  StreamingText,
  ThinkingState,
  TodoList,
  ToolApproval,
  ToolChips,
} from "./components/aiui.jsx";

import thinkingStateSource from "./components/thinking-state.jsx?raw";
import thinkingStateStyles from "./components/thinking-state.css?raw";
import chatWorkspaceSource from "./components/chat-workspace.jsx?raw";
import chatWorkspaceStyles from "./components/chat-workspace.css?raw";
import chatComposerSource from "./components/chat-composer.jsx?raw";
import chatComposerStyles from "./components/chat-composer.css?raw";
import codeBlockSource from "./components/code-block.jsx?raw";
import codeBlockStyles from "./components/code-block.css?raw";
import searchListSource from "./components/search-list.jsx?raw";
import searchListStyles from "./components/search-list.css?raw";
import sidebarNavSource from "./components/sidebar-nav.jsx?raw";
import sidebarNavStyles from "./components/sidebar-nav.css?raw";
import selectionActionsSource from "./components/selection-actions.jsx?raw";
import selectionActionsStyles from "./components/selection-actions.css?raw";
import citationsSource from "./components/citations.jsx?raw";
import citationsStyles from "./components/citations.css?raw";
import contextCardsSource from "./components/context-cards.jsx?raw";
import contextCardsStyles from "./components/context-cards.css?raw";
import expandableTabsSource from "./components/expandable-tabs.jsx?raw";
import expandableTabsStyles from "./components/expandable-tabs.css?raw";
import flowchartSource from "./components/flowchart.jsx?raw";
import flowchartStyles from "./components/flowchart.css?raw";
import insightCardsSource from "./components/insight-cards.jsx?raw";
import insightCardsStyles from "./components/insight-cards.css?raw";
import filterTableSource from "./components/filter-table.jsx?raw";
import filterTableStyles from "./components/filter-table.css?raw";
import loadingStatesSource from "./components/loading-states.jsx?raw";
import loadingStatesStyles from "./components/loading-states.css?raw";
import tetrisLoaderSource from "./components/tetris-loader.jsx?raw";
import tetrisLoaderStyles from "./components/tetris-loader.css?raw";
import messageScrollerSource from "./components/message-scroller.jsx?raw";
import messageScrollerStyles from "./components/message-scroller.css?raw";
import morphingSearchSource from "./components/morphing-search.jsx?raw";
import morphingSearchStyles from "./components/morphing-search.css?raw";
import promptInputSource from "./components/prompt-input.jsx?raw";
import promptInputStyles from "./components/prompt-input.css?raw";
import promptBarSource from "./components/prompt-bar.jsx?raw";
import promptBarStyles from "./components/prompt-bar.css?raw";
import progressControlsSource from "./components/progress-controls.jsx?raw";
import progressControlsStyles from "./components/progress-controls.css?raw";
import recommendationCardSource from "./components/recommendation-card.jsx?raw";
import recommendationCardStyles from "./components/recommendation-card.css?raw";
import recordsTableSource from "./components/records-table.jsx?raw";
import recordsTableStyles from "./components/records-table.css?raw";
import sharedStyles from "./components/shared.css?raw";
import streamingTextSource from "./components/streaming-text.jsx?raw";
import streamingTextStyles from "./components/streaming-text.css?raw";
import todoListSource from "./components/todo-list.jsx?raw";
import todoListStyles from "./components/todo-list.css?raw";
import toolApprovalSource from "./components/tool-approval.jsx?raw";
import toolApprovalStyles from "./components/tool-approval.css?raw";
import toolChipsSource from "./components/tool-chips.jsx?raw";
import toolChipsStyles from "./components/tool-chips.css?raw";
import aiuiLicense from "../LICENSE?raw";
import beuiLicense from "../licenses/beui-MIT.txt?raw";
import glimmLicense from "../licenses/glimm-MIT.txt?raw";

export const componentGroups = [
  { id: "conversation", label: "Conversation", labelZh: "对话" },
  { id: "navigation", label: "Navigation", labelZh: "导航" },
  { id: "search", label: "Search", labelZh: "搜索" },
  { id: "response", label: "Response", labelZh: "回答" },
  { id: "agents", label: "Agents", labelZh: "智能体" },
  { id: "tables", label: "Tables", labelZh: "表格" },
  { id: "states", label: "States", labelZh: "状态" },
];

const baseProps = [
  { name: "locale", type: '"en" | "zh"', defaultValue: '"en"', description: "Controls the component language.", zh: "控制组件语言。" },
  { name: "className", type: "string", defaultValue: "–", description: "Adds a class to the component root.", zh: "添加到组件根节点的类名。" },
];

// AIUI-assisted originals are part of both the development and production
// catalogs. The flag keeps the grouped catalog declarations compact.
const includeAiuiOriginalExtensions = true;

const catalog = [
  {
    id: "chat-workspace",
    group: "conversation",
    name: "Chat workspace",
    zh: "对话工作区",
    component: ChatWorkspace,
    exportName: "ChatWorkspace",
    file: "chat-workspace",
    source: chatWorkspaceSource,
    styles: chatWorkspaceStyles,
    description: "A complete compact chat surface with messages, input and send behavior.",
    descriptionZh: "包含消息、输入和发送行为的完整紧凑对话界面。",
    usage: '<ChatWorkspace locale="zh" onSend={handleSend} />',
    props: [
      ...baseProps,
      { name: "messages", type: "ChatMessage[]", defaultValue: "–", description: "Controls the displayed messages.", zh: "受控的消息列表。" },
      { name: "defaultMessages", type: "ChatMessage[]", defaultValue: "demo data", description: "Sets initial uncontrolled messages.", zh: "设置非受控模式下的初始消息。" },
      { name: "placeholder", type: "string", defaultValue: "localized", description: "Overrides the composer placeholder.", zh: "覆盖输入框占位文字。" },
      { name: "onSend", type: "(message) => void", defaultValue: "–", description: "Runs when a message is submitted.", zh: "提交消息时触发。" },
    ],
    alternatives: [
      {
        id: "chat-composer",
        name: "Chat composer",
        zh: "对话编排器",
        component: ChatComposer,
        exportName: "ChatComposer",
        file: "chat-composer",
        source: chatComposerSource,
        styles: chatComposerStyles,
        description: "An interactive tabbed chat panel with staged replies and an embedded composer.",
        descriptionZh: "带标签切换、分阶段回复和内置输入框的交互式对话面板。",
        usage: '<ChatComposer locale="zh" onSend={handleSend} />',
        props: [
          ...baseProps,
          { name: "onSend", type: "(value: string) => void", defaultValue: "–", description: "Runs after a prompt is sent.", zh: "发送提示词后触发。" },
        ],
      },
      ...(includeAiuiOriginalExtensions ? [{
        id: "search-list",
        name: "Search list",
        zh: "搜索列表",
        component: SearchList,
        exportName: "SearchList",
        file: "search-list",
        source: searchListSource,
        styles: searchListStyles,
        description: "A compact command search with live filtering, clear action and a useful empty state.",
        descriptionZh: "支持实时筛选、清除操作和空结果状态的紧凑命令搜索。",
        usage: '<SearchList locale="zh" items={items} onSelect={handleSelect} />',
        props: [
          ...baseProps,
          { name: "items", type: "SearchListItem[]", defaultValue: "demo data", description: "Sets the localized searchable options.", zh: "设置可本地化的搜索选项。" },
          { name: "onSelect", type: "(item, label) => void", defaultValue: "–", description: "Runs when a result is selected.", zh: "选择搜索结果时触发。" },
        ],
      }] : []),
    ],
  },
  {
    id: "message-scroller",
    group: "conversation",
    name: "Message scroller",
    zh: "消息滚动器",
    component: MessageScroller,
    exportName: "MessageScroller",
    file: "message-scroller",
    source: messageScrollerSource,
    styles: messageScrollerStyles,
    description: "A bounded conversation viewport with a jump-to-latest action.",
    descriptionZh: "带有跳转到最新消息操作的对话滚动区域。",
    usage: '<MessageScroller locale="zh" messages={messages} />',
    props: [
      ...baseProps,
      { name: "messages", type: "ChatMessage[]", defaultValue: "demo data", description: "Messages rendered inside the viewport.", zh: "显示在滚动区域内的消息。" },
    ],
  },
  {
    id: "prompt-input",
    group: "conversation",
    name: "Prompt input",
    zh: "提示词输入框",
    component: PromptInput,
    exportName: "PromptInput",
    file: "prompt-input",
    source: promptInputSource,
    styles: promptInputStyles,
    description: "An AI composer with attachment, send, running and stop states.",
    descriptionZh: "包含附件、发送、运行和停止状态的 AI 输入组件。",
    usage: '<PromptInput locale="zh" onSubmit={handleSubmit} onStop={handleStop} />',
    props: [
      ...baseProps,
      { name: "defaultValue", type: "string", defaultValue: '""', description: "Sets the initial prompt.", zh: "设置初始输入内容。" },
      { name: "running", type: "boolean", defaultValue: "internal", description: "Controls the send or stop state.", zh: "控制发送或停止状态。" },
      { name: "onSubmit", type: "(value) => void", defaultValue: "–", description: "Runs when a prompt is submitted.", zh: "提交提示词时触发。" },
      { name: "onStop", type: "() => void", defaultValue: "–", description: "Runs when generation is stopped.", zh: "停止生成时触发。" },
      { name: "onAttach", type: "() => void", defaultValue: "–", description: "Runs when attachment is requested.", zh: "点击附件操作时触发。" },
    ],
    alternatives: [
      {
        id: "prompt-bar",
        name: "Prompt bar",
        zh: "提示词工具栏",
        component: PromptBar,
        exportName: "PromptBar",
        file: "prompt-bar",
        source: promptBarSource,
        styles: promptBarStyles,
        previewVariants: ["Rounded", "Pill"],
        dependencies: ["lucide-react", "glimm"],
        description: "A compact composer with source search, slash commands, model switching, dictation and attachments.",
        descriptionZh: "支持来源搜索、斜杠命令、模型切换、语音输入与附件的紧凑输入组件。",
        usage: '<PromptBar locale="zh" variant="Rounded" onSend={handleSend} />',
        props: [
          ...baseProps,
          { name: "variant", type: '"Rounded" | "Pill"', defaultValue: '"Rounded"', description: "Selects the composer shape.", zh: "选择输入组件外形。" },
          { name: "demo", type: "boolean", defaultValue: "true", description: "Runs the self-guided interaction walkthrough.", zh: "运行自动交互演示。" },
          { name: "tall", type: "boolean", defaultValue: "false", description: "Uses a multiline hero layout.", zh: "使用多行的大尺寸布局。" },
          { name: "placeholder", type: "string", defaultValue: "localized", description: "Overrides the prompt placeholder.", zh: "覆盖输入框占位文字。" },
          { name: "onSend", type: "(value: string) => void", defaultValue: "–", description: "Runs after a prompt is sent.", zh: "发送提示词后触发。" },
        ],
      },
      ...(includeAiuiOriginalExtensions ? [{
        id: "selection-actions",
        name: "Selection actions",
        zh: "划词 AI 操作",
        component: SelectionActions,
        exportName: "SelectionActions",
        file: "selection-actions",
        source: selectionActionsSource,
        styles: selectionActionsStyles,
        description: "A contextual AI edit bar for explaining, improving, shortening and rewriting selected text.",
        descriptionZh: "用于解释、优化、缩短和改写所选文字的上下文 AI 编辑工具栏。",
        usage: '<SelectionActions locale="zh" onKeep={handleKeep} onDiscard={handleDiscard} />',
        props: [
          ...baseProps,
          { name: "onKeep", type: "(value: string) => void", defaultValue: "–", description: "Runs when the generated rewrite is kept.", zh: "保留生成的改写时触发。" },
          { name: "onDiscard", type: "() => void", defaultValue: "–", description: "Runs when the generated rewrite is discarded.", zh: "放弃生成的改写时触发。" },
        ],
      }] : []),
    ],
  },
  ...(includeAiuiOriginalExtensions ? [{
    id: "sidebar-nav",
    group: "navigation",
    name: "Sidebar nav",
    zh: "侧边栏导航",
    component: SidebarNav,
    exportName: "SidebarNav",
    file: "sidebar-nav",
    source: sidebarNavSource,
    styles: sidebarNavStyles,
    description: "A collapsible workspace rail with navigation, searchable chat history and a workspace switcher.",
    descriptionZh: "包含工作区切换、主导航、可搜索对话记录和收起状态的侧边栏。",
    usage: '<SidebarNav locale="zh" onPick={handlePick} onNewChat={handleNewChat} />',
    props: [
      ...baseProps,
      { name: "activeTitle", type: "string | null", defaultValue: "internal", description: "Controls the selected recent chat.", zh: "控制当前选中的最近对话。" },
      { name: "recents", type: "SidebarRecent[]", defaultValue: "demo data", description: "Sets the searchable recent-chat list.", zh: "设置可搜索的最近对话列表。" },
      { name: "fill", type: "boolean", defaultValue: "false", description: "Fills an explicitly sized parent; the default height follows its content.", zh: "填满显式设高的父容器；默认高度跟随内容。" },
      { name: "onNewChat", type: "() => void", defaultValue: "–", description: "Runs when a new chat is requested.", zh: "请求新建对话时触发。" },
      { name: "onPick", type: "(id, label, prompt?) => void", defaultValue: "–", description: "Runs when a recent chat is selected.", zh: "选择最近对话时触发。" },
    ],
  }] : []),
  {
    id: "expandable-tabs",
    group: "navigation",
    name: "Expandable tabs",
    zh: "可展开标签栏",
    component: ExpandableTabsDemo,
    exportName: "ExpandableTabs",
    file: "expandable-tabs",
    source: expandableTabsSource,
    styles: expandableTabsStyles,
    description: "An icon tab bar whose active tab expands into a labelled pill and reveals a height-morphing panel above it.",
    descriptionZh: "活动标签会展开为带文字的胶囊，并在上方展示高度形变内容面板的图标标签栏。",
    usage: '<ExpandableTabs items={items} defaultValue="overview" onValueChange={setActiveTab} />',
    props: [
      { name: "items", type: "ExpandableTabsItem[]", defaultValue: "[]", description: "Sets tab ids, labels, icons and panel content.", zh: "设置标签 id、文字、图标与面板内容。" },
      { name: "value", type: "string | null", defaultValue: "uncontrolled", description: "Controls the active tab; null closes the panel.", zh: "受控设置活动标签；null 会关闭面板。" },
      { name: "defaultValue", type: "string | null", defaultValue: "null", description: "Sets the initial uncontrolled tab.", zh: "设置非受控模式的初始标签。" },
      { name: "onValueChange", type: "(id: string | null) => void", defaultValue: "–", description: "Runs when a tab opens, changes or closes.", zh: "标签打开、切换或关闭时触发。" },
      { name: "className", type: "string", defaultValue: "–", description: "Adds a class to the component root.", zh: "添加到组件根节点的类名。" },
      { name: "classNames", type: "ExpandableTabsClassNames", defaultValue: "–", description: "Extends individual panel, bar, tab, icon, label and pill slots.", zh: "扩展面板、标签栏、标签、图标、文字与胶囊槽位。" },
    ],
    provenance: "beUI by Saurabh Chauhan · MIT",
    sourceUrl: "https://beui.dev/components/blocks/expandable-tabs",
    licenseNote: "Adapted from beUI Expandable Tabs under the MIT License. The original copyright and beUI license text are preserved in the copy-paste bundle.",
    licenseNoteZh: "基于 beUI Expandable Tabs 按 MIT 许可证适配；复制包中保留原作者版权与 beUI 许可证全文。",
    dependencies: ["motion"],
    licenseFiles: [{ id: "beui-license", name: "licenses/beui-MIT.txt", language: "text", code: beuiLicense }],
    includeAiuiLicense: false,
    releaseStatus: "third-party-mit",
  },
  {
    id: "morphing-search",
    group: "search",
    name: "Morphing search",
    zh: "形变搜索",
    component: MorphingSearch,
    exportName: "MorphingSearch",
    file: "morphing-search",
    source: morphingSearchSource,
    styles: morphingSearchStyles,
    description: "A search trigger that morphs into a keyboard-navigable glass results surface.",
    descriptionZh: "点击或按快捷键后形变为玻璃质感结果面板的搜索组件，支持键盘导航。",
    usage: '<MorphingSearch locale="zh" items={items} onSelect={handleSelect} />',
    props: [
      ...baseProps,
      { name: "items", type: "MorphingSearchItem[]", defaultValue: "demo data", description: "Sets searchable results, descriptions, keywords and icons.", zh: "设置可搜索结果、描述、关键词和图标。" },
      { name: "placeholder", type: "string", defaultValue: "localized", description: "Overrides the localized search placeholder.", zh: "覆盖本地化搜索占位文字。" },
      { name: "shortcut", type: "string", defaultValue: '"f"', description: "Opens search with an unmodified keyboard key.", zh: "使用未组合修饰键的单个按键打开搜索。" },
      { name: "iconOnly", type: "boolean", defaultValue: "false", description: "Renders a compact icon trigger.", zh: "渲染紧凑的图标触发器。" },
      { name: "open", type: "boolean", defaultValue: "uncontrolled", description: "Controls the expanded search surface.", zh: "受控展开搜索面板。" },
      { name: "defaultOpen", type: "boolean", defaultValue: "false", description: "Sets the initial uncontrolled open state.", zh: "设置非受控模式下的初始展开状态。" },
      { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "–", description: "Runs when the search surface opens or closes.", zh: "搜索面板打开或关闭时触发。" },
      { name: "onQueryChange", type: "(query: string) => void", defaultValue: "–", description: "Runs when the query changes.", zh: "搜索词变化时触发。" },
      { name: "onSelect", type: "(item) => void", defaultValue: "–", description: "Runs after a result is selected.", zh: "选择搜索结果后触发。" },
    ],
    provenance: "beUI by Saurabh Chauhan · MIT",
    sourceUrl: "https://beui.dev/components/blocks/morphing-search",
    licenseNote: "Adapted from beUI Morphing Search under the MIT License. The original copyright and beUI license text are preserved in the copy-paste bundle.",
    licenseNoteZh: "基于 beUI Morphing Search 按 MIT 许可证适配；复制包中保留原作者版权与 beUI 许可证全文。",
    dependencies: ["lucide-react", "motion"],
    licenseFiles: [{ id: "beui-license", name: "licenses/beui-MIT.txt", language: "text", code: beuiLicense }],
    includeAiuiLicense: false,
    releaseStatus: "third-party-mit",
  },
  {
    id: "streaming-text",
    group: "response",
    name: "Streaming text",
    zh: "流式文本",
    component: StreamingText,
    exportName: "StreamingText",
    file: "streaming-text",
    source: streamingTextSource,
    styles: streamingTextStyles,
    description: "Words resolve from blur before citations, actions, sources and follow-up prompts become available.",
    descriptionZh: "文字逐词从模糊中显现，完成后显示引用、操作、来源与追问建议。",
    usage: '<StreamingText loop onDone={handleDone} />',
    props: [
      { name: "loop", type: "boolean", defaultValue: "true", description: "Restarts the stream after its hold state.", zh: "停留结束后重新开始流式动画。" },
      { name: "fill", type: "boolean", defaultValue: "false", description: "Fills the available parent width.", zh: "占满父容器可用宽度。" },
      { name: "onDone", type: "() => void", defaultValue: "–", description: "Runs after a non-looping stream completes.", zh: "非循环播放完成后触发。" },
      { name: "className", type: "string", defaultValue: "–", description: "Adds a class to the component root.", zh: "添加到组件根节点的类名。" },
    ],
    alternatives: [
      ...(includeAiuiOriginalExtensions ? [{
        id: "code-block",
        name: "Code block",
        zh: "流式代码块",
        component: CodeBlock,
        exportName: "CodeBlock",
        file: "code-block",
        source: codeBlockSource,
        styles: codeBlockStyles,
        description: "Agent-written code that streams line by line with syntax color and a live copy action.",
        descriptionZh: "逐行流式写入、带语法颜色和即时复制操作的智能体代码块。",
        usage: '<CodeBlock locale="zh" filename="churn.ts" onCopy={handleCopy} />',
        props: [
          ...baseProps,
          { name: "filename", type: "string", defaultValue: '"churn.ts"', description: "Sets the code filename.", zh: "设置代码文件名。" },
          { name: "language", type: "string", defaultValue: '"TypeScript"', description: "Sets the language label.", zh: "设置语言标签。" },
          { name: "lines", type: "CodeBlockLine[]", defaultValue: "demo data", description: "Tokenized lines rendered by the stream.", zh: "流式显示的分词代码行。" },
          { name: "raw", type: "string", defaultValue: "demo code", description: "Raw code copied to the clipboard.", zh: "复制到剪贴板的原始代码。" },
          { name: "onCopy", type: "(value: string) => void", defaultValue: "–", description: "Runs after code is copied.", zh: "代码复制成功后触发。" },
        ],
      }] : []),
    ],
  },
  {
    id: "citations",
    group: "response",
    name: "Citations",
    zh: "引用来源",
    component: Citations,
    exportName: "Citations",
    file: "citations",
    source: citationsSource,
    styles: citationsStyles,
    description: "Inline evidence with a compact expandable source list.",
    descriptionZh: "包含紧凑可展开来源列表的行内引用组件。",
    usage: '<Citations locale="zh" text={answer} sources={sources} />',
    props: [
      ...baseProps,
      { name: "text", type: "string", defaultValue: "demo copy", description: "Claim text shown before the citation.", zh: "显示在引用前的结论文字。" },
      { name: "sources", type: "CitationSource[]", defaultValue: "demo data", description: "Evidence links shown when expanded.", zh: "展开后显示的证据链接。" },
    ],
    alternatives: [
      ...(includeAiuiOriginalExtensions ? [{
        id: "context-cards",
        name: "Context cards",
        zh: "上下文卡片",
        component: ContextCards,
        exportName: "ContextCards",
        file: "context-cards",
        source: contextCardsSource,
        styles: contextCardsStyles,
        description: "Retrieved chunks that enter once and remain available with persistent source chips.",
        descriptionZh: "一次进入并持续保留的检索片段卡片，附带持久显示的来源标签。",
        usage: '<ContextCards locale="zh" chunks={chunks} />',
        props: [
          ...baseProps,
          { name: "chunks", type: "ContextChunk[]", defaultValue: "demo data", description: "Retrieved chunks rendered as source cards.", zh: "以来源卡片展示的检索片段。" },
        ],
      }] : []),
      ...(includeAiuiOriginalExtensions ? [{
        id: "insight-cards",
        name: "Insight cards",
        zh: "洞察卡片",
        component: InsightCards,
        exportName: "InsightCards",
        file: "insight-cards",
        source: insightCardsSource,
        styles: insightCardsStyles,
        description: "A three-card evidence carousel for comparison, anomaly and allocation insights.",
        descriptionZh: "展示对比、异常与分配洞察的三页证据卡片轮播。",
        usage: '<InsightCards locale="zh" onPageChange={handlePageChange} />',
        props: [
          ...baseProps,
          { name: "onPageChange", type: "(page: InsightCardPage) => void", defaultValue: "–", description: "Runs when the active insight page changes.", zh: "切换当前洞察页时触发。" },
        ],
      }] : []),
    ],
  },
  {
    id: "thinking-state",
    group: "agents",
    name: "Thinking",
    zh: "思考过程",
    component: ThinkingState,
    exportName: "ThinkingState",
    file: "thinking-state",
    source: thinkingStateSource,
    styles: thinkingStateStyles,
    previewVariants: ["Steps", "Reasoning", "Search", "Coding"],
    description: "An expandable agent trace for steps, reasoning, web search and coding tools.",
    descriptionZh: "可展开的智能体轨迹，支持步骤、推理、网页搜索和编码工具四种模式。",
    usage: '<ThinkingState variant="Search" onSettled={handleSettled} />',
    props: [
      { name: "variant", type: '"Steps" | "Reasoning" | "Search" | "Coding"', defaultValue: '"Steps"', description: "Selects the trace content and behavior.", zh: "选择轨迹内容与交互模式。" },
      { name: "onSettled", type: "() => void", defaultValue: "–", description: "Runs once after the trace settles.", zh: "轨迹运行完成并稳定后触发一次。" },
      { name: "className", type: "string", defaultValue: "–", description: "Adds a class to the component root.", zh: "添加到组件根节点的类名。" },
    ],
    alternatives: [
      ...(includeAiuiOriginalExtensions ? [{
        id: "tool-chips",
        name: "Tool chips",
        zh: "工具调用标签",
        component: ToolChips,
        exportName: "ToolChips",
        file: "tool-chips",
        source: toolChipsSource,
        styles: toolChipsStyles,
        description: "A staged agent run with expandable tool rows, file chips and hoverable diff previews.",
        descriptionZh: "分阶段展示的智能体执行记录，包含可展开工具行、文件标签与悬浮差异预览。",
        usage: '<ToolChips locale="zh" />',
        props: baseProps,
      }] : []),
      ...(includeAiuiOriginalExtensions ? [{
        id: "flowchart",
        name: "Flowchart",
        zh: "流程图",
        component: Flowchart,
        exportName: "Flowchart",
        file: "flowchart",
        source: flowchartSource,
        styles: flowchartStyles,
        description: "A draggable trigger-and-condition workflow with editable rule fields and a live connector.",
        descriptionZh: "包含可拖动触发器、条件节点、可编辑规则和实时连线的工作流。",
        usage: '<Flowchart locale="zh" onSelect={handleSelect} />',
        props: [
          ...baseProps,
          { name: "onSelect", type: "(node: FlowchartNode) => void", defaultValue: "–", description: "Runs when a workflow node is selected.", zh: "选择工作流节点时触发。" },
        ],
      }] : []),
    ],
  },
  {
    id: "todo-list",
    group: "agents",
    name: "Todo list",
    zh: "任务清单",
    component: TodoList,
    exportName: "TodoList",
    file: "todo-list",
    source: todoListSource,
    styles: todoListStyles,
    description: "A compact interactive checklist for agent plans and task progress.",
    descriptionZh: "用于智能体计划和任务进度的紧凑交互清单。",
    usage: '<TodoList locale="zh" items={items} onChange={setItems} />',
    props: [
      ...baseProps,
      { name: "items", type: "TodoItem[]", defaultValue: "demo data", description: "Controls the checklist items.", zh: "受控的任务列表。" },
      { name: "onChange", type: "(items) => void", defaultValue: "–", description: "Runs after a task is toggled.", zh: "任务状态切换后触发。" },
    ],
  },
  {
    id: "tool-approval",
    group: "agents",
    name: "Tool approval",
    zh: "工具授权",
    component: ToolApproval,
    exportName: "ToolApproval",
    file: "tool-approval",
    source: toolApprovalSource,
    styles: toolApprovalStyles,
    description: "A decision card for reviewing and approving an agent tool action.",
    descriptionZh: "用于审查和批准智能体工具操作的决策卡片。",
    usage: '<ToolApproval locale="zh" request={request} onDecision={handleDecision} />',
    props: [
      ...baseProps,
      { name: "request", type: "ToolApprovalRequest", defaultValue: "demo data", description: "Action that needs user approval.", zh: "需要用户确认的工具操作。" },
      { name: "onDecision", type: '("allowed" | "denied") => void', defaultValue: "–", description: "Runs after the user decides.", zh: "用户做出决定后触发。" },
    ],
    alternatives: [
      ...(includeAiuiOriginalExtensions ? [{
        id: "recommendation-card",
        name: "Recommendation card",
        zh: "推荐卡片",
        component: RecommendationCard,
        exportName: "RecommendationCard",
        file: "recommendation-card",
        source: recommendationCardSource,
        styles: recommendationCardStyles,
        description: "A recommendation that opens alternative options, promotes a new choice and confirms the decision.",
        descriptionZh: "可展开备选方案、切换主推荐并确认选择的推荐卡片。",
        usage: '<RecommendationCard locale="zh" onAccept={handleAccept} />',
        props: [
          ...baseProps,
          { name: "onAccept", type: '(option: "high" | "review" | "none") => void', defaultValue: "–", description: "Runs when the active recommendation is accepted.", zh: "接受当前推荐方案时触发。" },
        ],
      }] : []),
    ],
  },
  {
    id: "filter-table",
    group: "tables",
    name: "Filter table",
    zh: "筛选表格",
    component: FilterTable,
    exportName: "FilterTable",
    file: "filter-table",
    source: filterTableSource,
    styles: filterTableStyles,
    description: "Status chips directly filter a compact table with animated row transitions.",
    descriptionZh: "使用状态标签直接筛选紧凑表格，并带有平滑的行切换动画。",
    usage: '<FilterTable locale="zh" rows={rows} />',
    props: [
      ...baseProps,
      { name: "rows", type: "FilterTableRow[]", defaultValue: "demo data", description: "Rows rendered in the filterable table.", zh: "显示在可筛选表格中的数据。" },
    ],
    alternatives: [
      {
        id: "records-table",
        name: "Records table",
        zh: "AI 记录表",
        component: RecordsTable,
        exportName: "RecordsTable",
        file: "records-table",
        source: recordsTableSource,
        styles: recordsTableStyles,
        description: "An AI spreadsheet grid with selection, sorting, property configuration and row-by-row calculation.",
        descriptionZh: "支持选择、排序、属性配置和逐行计算的 AI 表格组件。",
        usage: '<RecordsTable locale="zh" rows={rows} />',
        props: [
          ...baseProps,
          { name: "rows", type: "RecordsTableRow[]", defaultValue: "demo data", description: "Company records rendered in the grid.", zh: "显示在表格中的公司记录。" },
        ],
      },
    ],
  },
  {
    id: "loading-states",
    group: "states",
    name: "Loading states",
    zh: "加载状态",
    component: LoadingStates,
    exportName: "LoadingStates",
    file: "loading-states",
    previewVariants: ["Drive", "Dots", "Orbit", "Surfer"],
    source: loadingStatesSource,
    styles: loadingStatesStyles,
    description: "A pixel-grid loader with Drive, Dots, Orbit and Surfer modes, shimmer text and a live timer.",
    descriptionZh: "带 Drive、Dots、Orbit、Surfer 模式、文字扫光与实时计时的像素网格加载器。",
    usage: '<LoadingStates variant="Drive" label="Churning" />',
    props: [
      { name: "variant", type: '"Drive" | "Dots" | "Orbit" | "Surfer"', defaultValue: '"Drive"', description: "Selects the grid motion pattern.", zh: "选择像素网格的运动模式。" },
      { name: "label", type: "string", defaultValue: '"Churning"', description: "Overrides the shimmering status label.", zh: "覆盖带扫光效果的状态文字。" },
      { name: "videoSrc", type: "string", defaultValue: '"/subway-surfers.mp4"', description: "Sets the optional Surfer video source.", zh: "设置 Surfer 模式下的视频地址。" },
      { name: "className", type: "string", defaultValue: "–", description: "Adds a class to the component root.", zh: "添加到组件根节点的类名。" },
    ],
    alternatives: [
      ...(includeAiuiOriginalExtensions ? [{
        id: "tetris-loader",
        name: "Tetris loader",
        zh: "俄罗斯方块加载器",
        component: TetrisLoaderDemo,
        exportName: "TetrisLoader",
        file: "tetris-loader",
        source: tetrisLoaderSource,
        styles: tetrisLoaderStyles,
        dependencies: [],
        description: "An autonomous Tetris board that stacks, clears lines and loops while longer work is running.",
        descriptionZh: "在长任务运行期间自动堆叠、消行并循环播放的俄罗斯方块加载器。",
        usage: '<TetrisLoader columns={8} rows={16} cellSize={3} gap={1} speed={40} label="Building your app" />',
        props: [
          { name: "columns", type: "number", defaultValue: "8", description: "Sets the board width, with a minimum of four cells.", zh: "设置棋盘宽度，最少为 4 格。" },
          { name: "rows", type: "number", defaultValue: "16", description: "Sets the board height, with a minimum of six cells.", zh: "设置棋盘高度，最少为 6 格。" },
          { name: "cellSize", type: "number | string", defaultValue: "6", description: "Sets the side length of each cell.", zh: "设置每个方格的边长。" },
          { name: "gap", type: "number | string", defaultValue: "2", description: "Sets the space between cells.", zh: "设置方格之间的间距。" },
          { name: "speed", type: "number", defaultValue: "40", description: "Sets milliseconds per animation frame.", zh: "设置每个动画帧的毫秒数。" },
          { name: "playing", type: "boolean", defaultValue: "true", description: "Pauses or resumes playback.", zh: "暂停或继续播放。" },
          { name: "loop", type: "boolean", defaultValue: "true", description: "Starts a fresh game after the board finishes.", zh: "一局结束后是否开始新游戏。" },
          { name: "onComplete", type: "() => void", defaultValue: "–", description: "Runs whenever a game reaches its end.", zh: "每局结束时触发。" },
          { name: "label", type: "string", defaultValue: '"Loading"', description: "Sets the screen-reader status label.", zh: "设置屏幕阅读器播报文字。" },
          { name: "colors", type: "readonly string[]", defaultValue: "palette", description: "Overrides the seven tetromino colors.", zh: "覆盖 7 种方块颜色。" },
          { name: "className", type: "string", defaultValue: "–", description: "Adds a class to the component root.", zh: "添加到组件根节点的类名。" },
        ],
      }] : []),
      ...(includeAiuiOriginalExtensions ? [{
        id: "progress-controls",
        name: "Progress controls",
        zh: "进度控制器",
        component: ProgressControls,
        exportName: "ProgressControls",
        file: "progress-controls",
        source: progressControlsSource,
        styles: progressControlsStyles,
        dependencies: [],
        description: "Three tactile parameter sliders with filled tracks, quiet ticks and live numeric values.",
        descriptionZh: "带填充轨道、弱化刻度与实时数值的三组参数滑杆。",
        usage: '<ProgressControls locale="zh" defaultValues={{ opacity: 0.48, scale: 1.5, rotation: 45 }} />',
        props: [
          ...baseProps,
          { name: "values", type: "Partial<ProgressControlValues>", defaultValue: "–", description: "Controls one or more slider values.", zh: "受控设置一个或多个滑杆数值。" },
          { name: "defaultValues", type: "Partial<ProgressControlValues>", defaultValue: "demo values", description: "Sets the initial uncontrolled values.", zh: "设置非受控模式下的初始数值。" },
          { name: "onChange", type: "(values, key) => void", defaultValue: "–", description: "Runs whenever a slider changes.", zh: "任一滑杆数值变化时触发。" },
        ],
      }] : []),
    ],
  },
];

const cssByFile = {
  "thinking-state": thinkingStateStyles,
  "chat-workspace": chatWorkspaceStyles,
  "chat-composer": chatComposerStyles,
  citations: citationsStyles,
  "expandable-tabs": expandableTabsStyles,
  "loading-states": loadingStatesStyles,
  "message-scroller": messageScrollerStyles,
  "morphing-search": morphingSearchStyles,
  "prompt-input": promptInputStyles,
  "prompt-bar": promptBarStyles,
  "filter-table": filterTableStyles,
  "records-table": recordsTableStyles,
  "streaming-text": streamingTextStyles,
  "todo-list": todoListStyles,
  "tool-approval": toolApprovalStyles,
  ...(includeAiuiOriginalExtensions ? {
    "code-block": codeBlockStyles,
    "search-list": searchListStyles,
    "sidebar-nav": sidebarNavStyles,
    "selection-actions": selectionActionsStyles,
    "context-cards": contextCardsStyles,
    flowchart: flowchartStyles,
    "insight-cards": insightCardsStyles,
    "tetris-loader": tetrisLoaderStyles,
    "progress-controls": progressControlsStyles,
    "recommendation-card": recommendationCardStyles,
    "tool-chips": toolChipsStyles,
  } : {}),
};

function enrichImplementation(item, position, group) {
  const usage = `import "@aiuicomponents/components/styles.css";
import { ${item.exportName} } from "@aiuicomponents/components";

${item.usage}`;

  return {
    ...item,
    group,
    index: position + 1,
    groupLabel: componentGroups.find((entry) => entry.id === group)?.label ?? group,
    groupLabelZh: componentGroups.find((entry) => entry.id === group)?.labelZh ?? group,
    usage,
    provenance: item.provenance ?? "AIUI Original · MIT",
    sourceUrl: item.sourceUrl ?? `https://github.com/connie918/aiui-components/blob/main/src/components/${item.file}.jsx`,
    licenseNote: item.licenseNote ?? "Original AIUI Components source, released under the MIT License.",
    licenseNoteZh: item.licenseNoteZh ?? "AIUI Components 原创源码，采用 MIT 许可证发布。",
    dependencies: item.dependencies ?? ["lucide-react"],
    copyFiles: [
      { id: "component", name: `components/${item.file}.jsx`, language: "jsx", code: item.source },
      { id: "styles", name: `components/${item.file}.css`, language: "css", code: cssByFile[item.file] },
      { id: "shared", name: "components/shared.css", language: "css", code: sharedStyles },
      { id: "example", name: "example.jsx", language: "jsx", code: usage },
      ...(item.dependencies?.includes("glimm") ? [{ id: "glimm-license", name: "licenses/glimm-MIT.txt", language: "text", code: glimmLicense }] : []),
      ...(item.licenseFiles ?? []),
      ...(item.includeAiuiLicense === false ? [] : [{ id: "license", name: "LICENSE", language: "text", code: aiuiLicense }]),
    ],
    copy: {
      en: { description: item.description },
      zh: { description: item.descriptionZh },
    },
  };
}

export const components = catalog.map((item, position) => {
  const { alternatives = [], ...primary } = item;
  const enrichedAlternatives = alternatives.map((alternative) => enrichImplementation(alternative, position, item.group));

  return {
    ...enrichImplementation(primary, position, item.group),
    alternatives: enrichedAlternatives,
    implementationCount: enrichedAlternatives.length + 1,
  };
});

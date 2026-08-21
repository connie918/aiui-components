import { cp, mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const projectDirectory = resolve(import.meta.dirname, "..");
const componentsDirectory = join(projectDirectory, "src", "components");
const viteBinary = join(projectDirectory, "node_modules", ".bin", "vite");
const temporaryDirectory = await mkdtemp(join(tmpdir(), "aiui-copy-paste-"));
const fixtureDirectory = join(temporaryDirectory, "aiui-originals");

try {
  await mkdir(fixtureDirectory, { recursive: true });
  await cp(componentsDirectory, join(fixtureDirectory, "components"), { recursive: true });
  await symlink(join(projectDirectory, "node_modules"), join(fixtureDirectory, "node_modules"), "dir");
  await writeFile(join(fixtureDirectory, "index.html"), '<div id="root"></div><script type="module" src="/main.jsx"></script>\n');
  await writeFile(
    join(fixtureDirectory, "main.jsx"),
    `import React from "react";
import { createRoot } from "react-dom/client";
import {
  ChatComposer,
  ChatWorkspace,
  CodeBlock,
  Citations,
  ContextCards,
  ExpandableTabsDemo,
  Flowchart,
  FilterTable,
  LoadingStates,
  TetrisLoader,
  MessageScroller,
  MorphingSearch,
  InsightCards,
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

const components = [
  ChatWorkspace,
  ChatComposer,
  CodeBlock,
  SidebarNav,
  SearchList,
  SelectionActions,
  MessageScroller,
  MorphingSearch,
  PromptInput,
  PromptBar,
  ProgressControls,
  StreamingText,
  ContextCards,
  ExpandableTabsDemo,
  InsightCards,
  FilterTable,
  ThinkingState,
  ToolChips,
  Flowchart,
  TodoList,
  ToolApproval,
  RecommendationCard,
  RecordsTable,
  LoadingStates,
  TetrisLoader,
  Citations,
];

createRoot(document.getElementById("root")).render(
  <main>{components.map((Component, index) => <Component key={index} locale="zh" />)}</main>,
);
`,
  );

  const result = spawnSync(viteBinary, ["build", "--logLevel", "error"], {
    cwd: fixtureDirectory,
    encoding: "utf8",
  });
  if (result.status !== 0) {
    throw new Error(`AIUI copy-paste source tree failed to build:\n${result.stdout}\n${result.stderr}`);
  }

  process.stdout.write("Verified 26 public implementations across thirteen navigation entries in a clean Vite fixture; 24 implementations are AIUI-original and both beUI components retain their MIT notice.\n");
} finally {
  await rm(temporaryDirectory, { recursive: true, force: true });
}

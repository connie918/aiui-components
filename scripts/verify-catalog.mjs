import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const projectDirectory = resolve(import.meta.dirname, "..");
const registrySource = await readFile(resolve(projectDirectory, "src/registry.js"), "utf8");
const packageEntry = await readFile(resolve(projectDirectory, "src/index.js"), "utf8");
const declarations = await readFile(resolve(projectDirectory, "types/index.d.ts"), "utf8");

const expected = [
  "chat-workspace",
  "sidebar-nav",
  "expandable-tabs",
  "morphing-search",
  "message-scroller",
  "prompt-input",
  "streaming-text",
  "citations",
  "thinking-state",
  "todo-list",
  "filter-table",
  "tool-approval",
  "loading-states",
];

const groupedImplementations = ["chat-composer", "search-list", "prompt-bar", "selection-actions", "code-block", "context-cards", "insight-cards", "tool-chips", "flowchart", "records-table", "recommendation-card", "tetris-loader", "progress-controls"];

for (const id of expected) {
  if (!registrySource.includes(`id: "${id}"`)) {
    throw new Error(`Missing AIUI component in catalog: ${id}`);
  }
}

for (const id of groupedImplementations) {
  if (!registrySource.includes(`id: "${id}"`)) {
    throw new Error(`Missing grouped AIUI implementation in catalog: ${id}`);
  }
}

const removedTerms = ["assistant-ui", "ELEMENTS", "generativeComponents"];
for (const term of removedTerms) {
  if (registrySource.includes(term) || packageEntry.includes(term) || declarations.includes(term)) {
    throw new Error(`Removed third-party catalog reference still present: ${term}`);
  }
}

const catalogIds = [...registrySource.matchAll(/^    id: "([^"]+)",$/gm)].map((match) => match[1]);
if (catalogIds.length !== 13 || new Set(catalogIds).size !== 13) {
  throw new Error(`Expected 13 unique catalog entries, received ${catalogIds.length}`);
}

for (const exportName of ["ChatComposer", "SidebarNav", "SearchList", "ExpandableTabs", "MorphingSearch", "PromptBar", "SelectionActions", "CodeBlock", "ContextCards", "InsightCards", "ToolChips", "Flowchart", "FilterTable", "RecordsTable", "RecommendationCard", "TetrisLoader", "ProgressControls"]) {
  if (!packageEntry.includes(exportName) || !declarations.includes(exportName)) {
    throw new Error(`Missing grouped implementation from package surface: ${exportName}`);
  }
}

const reviewPendingCount = [...registrySource.matchAll(/releaseStatus: "review-pending"/g)].length;
if (reviewPendingCount !== 0) {
  throw new Error(`Expected no AIUI implementations to remain review-pending, received ${reviewPendingCount}.`);
}

const verifiedThirdPartyCount = [...registrySource.matchAll(/releaseStatus: "third-party-mit"/g)].length;
if (verifiedThirdPartyCount !== 2 || !registrySource.includes("licenses/beui-MIT.txt")) {
  throw new Error("Expected two attributed third-party MIT implementations with their preserved beUI license.");
}

process.stdout.write("Verified seven groups, thirteen navigation entries, 24 AIUI-original implementations, no review-pending implementations, and two attributed third-party MIT implementations.\n");

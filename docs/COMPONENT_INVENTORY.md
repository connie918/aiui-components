# AIUI Components — Component Inventory

## Catalog source of truth

The public catalog contains eleven AIUI-original navigation entries and 24 implementations stored in `src/components/`. Equivalent implementations share one navigation entry and one documentation page; the sidebar badge shows how many implementations are in that group.

The complete catalog has thirteen entries across seven categories. Sidebar Nav is AIUI-original under `Navigation / 导航`; Morphing Search and Expandable Tabs are attributed beUI MIT entries under Search and Navigation.

## Groups and components

| Group | 中文 | Components |
| --- | --- | --- |
| Conversation | 对话 | Chat workspace **(3: ChatWorkspace, ChatComposer, SearchList)**, Message scroller, Prompt input **(3: PromptInput, PromptBar, SelectionActions)** |
| Navigation | 导航 | Sidebar Nav; Expandable Tabs **(beUI MIT)** |
| Search | 搜索 | Morphing Search **(beUI MIT)** |
| Response | 回答 | Streaming text **(2: StreamingText, CodeBlock)**, Citations **(3: Citations, ContextCards, InsightCards)** |
| Agents | 智能体 | Thinking **(3: ThinkingState, ToolChips, Flowchart)**, Todo list, Tool approval **(2: ToolApproval, RecommendationCard)** |
| Tables | 表格 | Filter table **(2: FilterTable, RecordsTable)** |
| States | 状态 | Loading states **(3: LoadingStates, TetrisLoader, ProgressControls)** |
| **Total** |  | **13 navigation entries / 26 implementations: 24 AIUI-original + 2 beUI MIT** |

## Distribution

Each component provides:

- a stable slug and package export;
- English and Chinese navigation labels;
- a working interactive preview;
- package usage and props;
- the original component file, component styles, shared styles, example, and MIT license for copy-paste;
- runtime dependency declarations (`lucide-react`, plus `glimm` for PromptBar).

## Provenance rule

- The current 24 AIUI-original implementations use the AIUI MIT license.
- PromptBar depends on the separately licensed MIT package `glimm`; its notice is preserved without relabeling that dependency as AIUI-original.
- Morphing Search is adapted from beUI by Saurabh Chauhan under MIT. It is a separately attributed third-party implementation, depends on `motion`, and includes `licenses/beui-MIT.txt` in its copy-paste bundle.
- Third-party component source is included only for the two attributed beUI MIT entries.
- A future external component requires an explicit product decision and a completed license review before inclusion; approved components remain visibly attributed and are counted separately from AIUI originals.
- `TetrisLoader` and `ProgressControls` are AIUI-assisted original implementations grouped under Loading states and are included in public distribution.

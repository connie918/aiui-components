import type { HTMLAttributes, ReactElement, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export type AIUILocale = "en" | "zh";

export interface AIUIBaseProps {
  locale?: AIUILocale;
  className?: string;
}

export interface ChatMessage {
  id?: string;
  role: "user" | "assistant";
  text?: string;
  content?: string;
}

export interface ChatWorkspaceProps extends AIUIBaseProps {
  messages?: ChatMessage[];
  defaultMessages?: ChatMessage[];
  placeholder?: string;
  onSend?: (message: ChatMessage) => void;
}

export interface ChatComposerProps extends AIUIBaseProps {
  onSend?: (value: string) => void;
}

export interface SidebarRecent {
  id: string;
  label: string | LocalizedText;
  prompt?: string;
}

export interface SidebarNavProps extends AIUIBaseProps {
  activeTitle?: string | null;
  fill?: boolean;
  onNewChat?: () => void;
  onPick?: (id: string, label: string, prompt?: string) => void;
  recents?: SidebarRecent[];
}

export interface SearchListProps extends AIUIBaseProps {
  items?: SearchListItem[];
  onSelect?: (item: SearchListItem, label: string) => void;
}

export type SearchListItem = string | LocalizedText;

export interface MorphingSearchItem {
  id: string;
  title: string | LocalizedText;
  description?: string | LocalizedText;
  keywords?: Array<string | LocalizedText>;
  icon?: LucideIcon;
  onSelect?: () => void;
}

export interface MorphingSearchProps extends AIUIBaseProps {
  items?: MorphingSearchItem[];
  placeholder?: string;
  shortcut?: string;
  iconOnly?: boolean;
  emptyMessage?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onQueryChange?: (query: string) => void;
  onSelect?: (item: MorphingSearchItem) => void;
}

export interface ExpandableTabsItem {
  id: string;
  label: string;
  icon: ReactNode;
  content: ReactNode;
}

export interface ExpandableTabsClassNames {
  root?: string;
  panel?: string;
  bar?: string;
  tab?: string;
  activeTab?: string;
  icon?: string;
  label?: string;
  pill?: string;
}

export interface ExpandableTabsProps {
  items: ExpandableTabsItem[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string | null) => void;
  className?: string;
  classNames?: ExpandableTabsClassNames;
}

export interface ExpandableTabsDemoProps extends AIUIBaseProps {}

export interface MessageScrollerProps extends AIUIBaseProps {
  messages?: ChatMessage[];
}

export interface PromptInputProps extends AIUIBaseProps {
  defaultValue?: string;
  running?: boolean;
  onSubmit?: (value: string) => void;
  onStop?: () => void;
  onAttach?: () => void;
}

export interface PromptBarProps extends AIUIBaseProps {
  variant?: "Rounded" | "Pill";
  demo?: boolean;
  tall?: boolean;
  placeholder?: string;
  onSend?: (value: string) => void;
}

export interface SelectionActionsProps extends AIUIBaseProps {
  onKeep?: (value: string) => void;
  onDiscard?: () => void;
}

export interface StreamingTextProps extends AIUIBaseProps {
  loop?: boolean;
  fill?: boolean;
  onDone?: () => void;
}

export type StreamingResponseProps = StreamingTextProps;

export type CodeTokenKind = "kw" | "str" | "num" | "fn" | "dim";

export interface CodeBlockToken {
  t: string;
  c?: CodeTokenKind;
}

export type CodeBlockLine = CodeBlockToken[];

export interface CodeBlockProps extends AIUIBaseProps {
  filename?: string;
  language?: string;
  lines?: CodeBlockLine[];
  raw?: string;
  onCopy?: (value: string) => void;
}

export interface ThinkingStateProps extends AIUIBaseProps {
  variant?: "Steps" | "Reasoning" | "Search" | "Coding";
  onSettled?: () => void;
}

export type AgentActivityProps = ThinkingStateProps;

export type FlowchartNode = "trigger" | "condition";

export interface FlowchartProps extends AIUIBaseProps {
  onSelect?: (node: FlowchartNode) => void;
}

export interface ToolChipsProps extends AIUIBaseProps {}

export interface TodoItem {
  id: string;
  label: string;
  done: boolean;
}

export interface TodoListProps extends AIUIBaseProps {
  items?: TodoItem[];
  onChange?: (items: TodoItem[]) => void;
}

export type FilterStatus = "todo" | "progress" | "done";

export interface FilterTableRow {
  task: string;
  taskZh?: string;
  date: string;
  status: FilterStatus;
  owner: string;
}

export interface FilterTableProps extends AIUIBaseProps {
  rows?: FilterTableRow[];
}

export type ConnectionStrength = "strong" | "weak" | "veryweak" | "none";

export interface RecordsTableRow {
  id: string;
  name: string;
  tags: string[];
  last: string;
  strength: ConnectionStrength;
  website?: string;
}

export interface RecordsTableProps extends AIUIBaseProps {
  rows?: RecordsTableRow[];
}

export interface ToolApprovalRequest {
  title: string;
  description: string;
  target: string;
}

export interface ToolApprovalProps extends AIUIBaseProps {
  request?: ToolApprovalRequest;
  onDecision?: (decision: "allowed" | "denied") => void;
}

export interface RecommendationCardProps extends AIUIBaseProps {
  onAccept?: (option: "high" | "review" | "none") => void;
}

export interface LoadingStatesProps extends AIUIBaseProps {
  variant?: "Drive" | "Dots" | "Orbit" | "Surfer";
  label?: string;
  videoSrc?: string;
}

export type LoadingStateProps = LoadingStatesProps;

export interface TetrisLoaderProps extends HTMLAttributes<HTMLDivElement> {
  columns?: number;
  rows?: number;
  cellSize?: number | string;
  gap?: number | string;
  speed?: number;
  playing?: boolean;
  loop?: boolean;
  onComplete?: () => void;
  label?: string;
  colors?: readonly string[];
  flashColor?: string;
  deadColor?: string;
  dotClassName?: string;
}

export interface TetrisLoaderDemoProps extends TetrisLoaderProps {
  locale?: AIUILocale;
}

export type TetrisFrames = number[][];

export interface ProgressControlValues {
  opacity: number;
  scale: number;
  rotation: number;
}

export type ProgressControlKey = keyof ProgressControlValues;

export interface ProgressControlsProps extends AIUIBaseProps {
  values?: Partial<ProgressControlValues>;
  defaultValues?: Partial<ProgressControlValues>;
  onChange?: (values: ProgressControlValues, key: ProgressControlKey) => void;
}

export interface CitationSource {
  title: string;
  url: string;
  meta?: string;
}

export interface CitationsProps extends AIUIBaseProps {
  text?: string;
  sources?: CitationSource[];
}

export interface LocalizedText {
  en: string;
  zh?: string;
}

export interface ContextChunk {
  title: string | LocalizedText;
  chars: string | LocalizedText;
  body: string | LocalizedText;
  source: string;
  badge: string;
  tone?: "red" | "green";
}

export interface ContextCardsProps extends AIUIBaseProps {
  chunks?: ContextChunk[];
}

export type InsightCardPage = "compare" | "anomaly" | "allocation";

export interface InsightCardsProps extends AIUIBaseProps {
  onPageChange?: (page: InsightCardPage) => void;
}

export declare function ChatWorkspace(props: ChatWorkspaceProps): ReactElement;
export declare function ChatComposer(props: ChatComposerProps): ReactElement;
export declare function SidebarNav(props: SidebarNavProps): ReactElement;
export declare function SearchList(props: SearchListProps): ReactElement;
export declare function MorphingSearch(props: MorphingSearchProps): ReactElement;
export declare function ExpandableTabs(props: ExpandableTabsProps): ReactElement;
export declare function ExpandableTabsDemo(props: ExpandableTabsDemoProps): ReactElement;
export declare function MessageScroller(props: MessageScrollerProps): ReactElement;
export declare function PromptInput(props: PromptInputProps): ReactElement;
export declare function PromptBar(props: PromptBarProps): ReactElement;
export declare function SelectionActions(props: SelectionActionsProps): ReactElement;
export declare function StreamingText(props: StreamingTextProps): ReactElement;
export declare function StreamingResponse(props: StreamingResponseProps): ReactElement;
export declare function CodeBlock(props: CodeBlockProps): ReactElement;
export declare function ThinkingState(props: ThinkingStateProps): ReactElement;
export declare function AgentActivity(props: AgentActivityProps): ReactElement;
export declare function Flowchart(props: FlowchartProps): ReactElement;
export declare function ToolChips(props: ToolChipsProps): ReactElement;
export declare function TodoList(props: TodoListProps): ReactElement;
export declare function FilterTable(props: FilterTableProps): ReactElement;
export declare function RecordsTable(props: RecordsTableProps): ReactElement;
export declare function ToolApproval(props: ToolApprovalProps): ReactElement;
export declare function RecommendationCard(props: RecommendationCardProps): ReactElement;
export declare function LoadingState(props: LoadingStateProps): ReactElement;
export declare function LoadingStates(props: LoadingStatesProps): ReactElement;
export declare function TetrisLoader(props: TetrisLoaderProps): ReactElement;
export declare function TetrisLoaderDemo(props: TetrisLoaderDemoProps): ReactElement;
export declare function generateTetrisFrames(width: number, height: number): TetrisFrames;
export declare function ProgressControls(props: ProgressControlsProps): ReactElement;
export declare function Citations(props: CitationsProps): ReactElement;
export declare function ContextCards(props: ContextCardsProps): ReactElement;
export declare function InsightCards(props: InsightCardsProps): ReactElement;

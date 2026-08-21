# AIUI Components — Desktop Design Specification

## Scope

AIUI Components is currently a desktop-web component library. Mobile layouts are not a product requirement for this phase. Existing responsive rules may remain as fallbacks, but new design and QA work targets desktop browsers only.

## Active layout baseline

The current documentation visual remains the active source of truth:

- header content: maximum 1280px;
- catalog layout: maximum 1280px;
- component sidebar column: 210px;
- sidebar/content gap: 56px;
- component article column: 982px;
- preview surface: minimum 400px high with a 24px radius; it expands with component content instead of clipping it;
- preview surface background: a quiet 16px dotted grid over a neutral surface, with a subtle inset boundary so components remain distinct from the documentation canvas;
- sidebar/content divider: one-pixel dashed line positioned in the center of the existing gap;
- sidebar behavior: sticky inside the viewport; independent vertical overflow remains available as the catalog grows;
- article behavior: one selected component at a time, preserving the existing detail-page structure.

The explored 960px layout with 288px sidebar and 672px content remains a deferred alternative. It must not replace the active layout unless explicitly approved later.

## Visual language

- Public brand: `AIUI Components`.
- Default theme: near-black background with restrained neutral surfaces.
- Accent: `#d7ff4f`, reserved for provenance and meaningful status; ordinary keyboard focus uses a neutral ring.
- Typography: compact sans-serif UI with monospace for indices, code, and technical metadata.
- Borders: low-contrast solid borders inside controls; dashed borders for large structural separation.
- Radius: 8–18px for controls and cards, 24px for the main preview surface.
- Density: documentation-first, quiet, and scannable; avoid decorative marketing sections inside component pages.

## Catalog and navigation

- The catalog contains eleven AIUI-original navigation entries from `src/components/`, with equivalent implementations grouped on one page, plus two attributed third-party MIT entries.
- Every entry requires a stable slug, English and Chinese name, group, sequential index, package export, live preview, source display, and copy-paste files.
- The sidebar uses semantic groups and may grow when a component does not fit an existing category. Current groups are Conversation, Navigation, Search, Response, Agents, Tables, and States. Both group labels and item labels switch between English and Chinese.
- Data grids with rows, columns, sorting, selection, filtering, or property configuration belong under Tables. Forms are reserved for field entry, validation, and submission. Demo content such as tasks does not change a table into a Todo component.
- Search must match both English and Chinese names.
- The selected component stays visually highlighted.
- The sidebar scrolls independently once its content exceeds the desktop viewport; the article remains on the document scroll.

## Preview interaction

- Preview actions stay in the upper-right corner and appear on hover or keyboard focus.
- The current active actions are restart preview and copy source.
- Restart remounts only the selected demo.
- Copy returns visible success feedback.
- Every demo owns its state and must not modify another demo.
- Portal-based demos expose their open state to the preview host. The stage expands while an overlay is visible and collapses only after its exit motion, so previews never cover the following documentation sections.
- Motion must respect `prefers-reduced-motion`.

## Source and distribution

- Package name: `@aiuicomponents/components`.
- The eleven public AIUI-original entries map to 24 public package implementations. The catalog uses thirteen semantic navigation entries across seven categories: Sidebar Nav and Expandable Tabs own standalone Navigation entries, Morphing Search owns a standalone Search entry, and Filter Table with Records Table share a standalone Tables entry.
- A sidebar number badge appears only when an entry contains more than one equivalent implementation and uses an 18 × 18px square with a 2px radius.
- Generic placeholder primitives must not be used to simulate distinct components.
- Copy-paste bundles include the selected source file, shared styles, component styles, dependencies, example, and AIUI MIT license.
- The 24 AIUI-original implementations use the project MIT license. Morphing Search and Expandable Tabs are separately attributed beUI MIT implementations and retain the original license notice.

## Performance requirements

- The detail page mounts only the currently selected preview.
- The sidebar renders all thirteen lightweight labels, while only the selected entry's live demos are mounted. Eleven entries are AIUI-original and two are attributed third-party MIT entries.
- Search filtering remains local and synchronous.
- Components with timers or animation must clean up their effects when unmounted.

## Production component contract

- Catalog previews are demonstrations of the shipped component, not one-off visual recreations.
- Components must preserve native HTML semantics and remain layout-safe inside an ordinary consuming container; documentation-stage CSS must not be required for internal alignment.
- Avoid brittle preview-only dimensions. Use intrinsic sizing, `min-width: 0`, overflow boundaries, and explicit container contracts where content can grow.
- Public APIs expose realistic data props, controlled or uncontrolled state where appropriate, event callbacks, localization, class-name extension, keyboard behavior, and accessible names.
- Verify every component in the documentation stage and in a plain host container, including representative long content and its primary interactive states.

## Desktop QA baseline

- Primary viewport: 1280 × 720 and 1440 × 1024.
- No horizontal page overflow.
- Sidebar divider remains visible while navigating the catalog.
- The first, middle, and final component entries open correctly.
- English/Chinese switching, search, package tabs, preview restart, and source copy remain functional.
- Run `npm run test:copy`, `npm run test:sites`, and `npm run build` before release handoff.

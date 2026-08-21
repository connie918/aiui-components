# Third-party notices

This file records external dependencies and reference sources reviewed for AIUI Components.

## Notice format

For each component or dependency, record:

```text
Name:
Source URL:
Author / copyright holder:
License:
Files included:
AIUI modifications:
Required notice:
Redistribution decision:
```

## Current dependencies and audit queue

### Lucide React

- Source: https://github.com/lucide-icons/lucide
- Package: `lucide-react`
- License: ISC
- Copyright: 2026 Lucide Icons and Contributors; selected Feather-derived icons also retain the Feather MIT notice included by Lucide.
- Current use: interface icons in the website and component demos.
- Files included: Lucide source is not bundled; `lucide-react` remains an external runtime dependency.
- License verification: checked against the `LICENSE` file shipped with the installed `lucide-react` package.
- Redistribution decision: allowed as a declared dependency under its existing license.

### glimm

- Source: https://glimm.dev
- Package: `glimm@0.3.0`
- License: MIT
- Copyright: 2026 Noman Ijaz — iamnoman.com
- Current use: optional WebGL rainbow sweep when Prompt Bar switches to its flagship demo model.
- Files included: the package build bundles the required glimm runtime for CommonJS compatibility; copy-paste users install `glimm` separately. Its MIT text is retained in `licenses/glimm-MIT.txt` and in Prompt Bar's copy-paste bundle.
- Redistribution decision: allowed as a declared dependency under its existing MIT license.

### Motion

- Source: https://github.com/motiondivision/motion
- Package: `motion@13.1.0`
- License: MIT
- Copyright: 2024 Motion B.V.
- Current use: shared-layout, presence, clip-path, measurement, and reduced-motion behavior in Morphing Search and Expandable Tabs.
- Files included: Motion source is not copied into the component; `motion` remains an external runtime dependency.
- License verification: checked against the `LICENSE.md` file shipped with the installed package.
- Redistribution decision: allowed as a declared dependency under its existing MIT license.

### beUI Morphing Search

- Source: https://beui.dev/components/blocks/morphing-search
- Repository: https://github.com/starc007/ui-components
- Author / copyright holder: Saurabh Chauhan, 2026
- License: MIT
- Files included: `src/components/morphing-search.jsx`, `src/components/morphing-search.css`, and `licenses/beui-MIT.txt`.
- AIUI modifications: converted the Tailwind/TypeScript source to the existing JavaScript and CSS component system, added Chinese/English copy and localized demo data, and retained the original portal, keyboard, focus, reduced-motion, and shared-layout behavior.
- Required notice: preserve the beUI copyright and MIT license text in substantial copies and copy-paste bundles.
- Redistribution decision: allowed as an attributed third-party MIT implementation. It must not be described as AIUI-original.

### beUI Expandable Tabs

- Source: https://beui.dev/components/blocks/expandable-tabs
- Repository: https://github.com/starc007/ui-components
- Author / copyright holder: Saurabh Chauhan, 2026
- License: MIT
- Files included: `src/components/expandable-tabs.jsx`, `src/components/expandable-tabs.css`, and `licenses/beui-MIT.txt`.
- AIUI modifications: converted the Tailwind/TypeScript source to the existing JavaScript and CSS component system, added a bilingual demonstration, generated collision-safe ARIA IDs per instance, and retained content measurement, controlled and uncontrolled state, outside-click and Escape dismissal, active-label expansion, reduced-motion, and shared-layout behavior.
- Required notice: preserve the beUI copyright and MIT license text in substantial copies and copy-paste bundles.
- Redistribution decision: allowed as an attributed third-party MIT implementation. It must not be described as AIUI-original.

### beUI-derived files in the current company project

- Source reference: https://beui.dev
- Scope: audit the files currently under `src/components/agents/` and their dependencies.
- Decision: pending; do not mark these files as AIUI-original until the audit is complete.
- Current package decision: none of these files are included in `@aiuicomponents/components@0.1.1`.

### AIUI-assisted original implementations

- Components: Sidebar Nav, Search List, Selection Actions, Code Block, Context Cards, Insight Cards, Tool Chips, Flowchart, Recommendation Card, Tetris Loader, Progress Controls, Filter Table, Records Table.
- Provenance decision: the user confirmed the supplied implementations were generated independently by another AI rather than migrated from third-party component source; Progress Controls was independently implemented inside this project.
- License: AIUI Components MIT.
- AIUI work: JavaScript conversion where needed, bilingual copy, production APIs, package declarations, semantic grouping, replacement of unavailable private helpers, accessible native range inputs for Progress Controls, and self-contained SVG charts in place of the unavailable Liveline helper.
- Redistribution decision: included in the public website, npm package, and complete copy-paste bundles as AIUI-assisted original source.

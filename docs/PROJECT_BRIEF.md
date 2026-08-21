# AIUI Components — Project Brief

## 1. Positioning

AIUI Components is an independent component library for building AI products. It exists to reduce repeated interface work across chat, agent, streaming, tool-use, evidence, and task-progress experiences.

The project is a personal product under the AIUI Components brand. It is not a public mirror of any company product and should not expose company names, internal routes, internal documents, private Figma links, or company data.

## 2. Audience

- AI product designers who need interaction references and reusable patterns.
- Frontend developers building React AI interfaces.
- Independent makers who want a complete component instead of a screenshot or a static mockup.

## 3. Public promises

Every public component should provide:

- a working interactive preview;
- a clear use case;
- documented states and accessibility behavior;
- a complete copy-paste version;
- npm/package usage where redistribution is permitted;
- source and license information.

## 4. Distribution

### npm

The intended package name is `@aiuicomponents/components`. The package should expose stable public components and a documented dependency policy.

### Copy-paste

Copy-paste means copying a complete component and the files it needs, not copying a partial visual fragment. The website should show required dependencies and any required license notice alongside the copied files.

## 5. Current catalog scope

The catalog contains eleven AIUI-original navigation entries with 24 package implementations. Equivalent implementations share one page:

1. Chat workspace
2. Message scroller
3. Prompt input
4. Streaming text
5. Thinking
6. Todo list
7. Tool approval
8. Loading states
9. Citations
10. Sidebar nav
11. Filter table

Third-party component source is included only after an explicit product decision and a completed provenance and redistribution review. Morphing Search is the first approved example: it is adapted from beUI under MIT, keeps Saurabh Chauhan's copyright and license text, and is never presented as AIUI-original.

AI-assisted originals, including Tetris Loader and Progress Controls under Loading states, use the AIUI MIT license and ship through the same public package and copy-paste path. Verified third-party MIT implementations are counted separately from AIUI originals and must ship with their notices.

## 6. Content model

The website should have bilingual routes or an equivalent locale model. Component names can remain English when they are API-facing; descriptions, guidance, and examples should be available in Chinese and English.

Recommended content for each component:

- Overview
- Use cases
- Interactive preview
- States
- Installation
- Copy source
- API / props
- Dependencies
- Accessibility
- Motion behavior
- License and source

## 7. Explicit non-goals

- Reproducing another project's branding or documentation word for word.
- Presenting third-party source as AIUI-original.
- Publishing unlicensed or unknown-provenance code.
- Migrating the RESONA product, workbench, meeting flow, or commercial state pages.

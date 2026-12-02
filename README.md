# AIUI Components

AIUI Components is a bilingual, reusable component library for AI products.

## Craft / 质感细节

`/craft/` is a separate gallery for approved interface details. It includes the material buttons, compact continuous-corner comparison, static chromatic-metal button on a square canvas, and material-node workflow, with interactive demos and bilingual prompt/code copying. It is separate from the component package and does not change the catalog counts below.

Maintain these examples here:

- Prompts and approved-case metadata: `src/craft/cases.js`
- Complete demos and copyable source: `public/craft/demos/*.html`
- Preview images: `public/craft/posters/*.webp`
- Gallery and loading behavior: `src/craft/`
- [Craft requirements, design, architecture and status](docs/craft/README.md)

The portfolio only contains lightweight covers and links. Run `npm run craft:export-portfolio` when its previews need to be synced. Future edits to the actual cases belong in this AIUI project.

It contains thirteen semantic navigation entries across seven categories. Eleven AIUI-original entries expose 24 implementations, while two attributed beUI MIT entries remain clearly identified as third-party. Equivalent implementations share one documentation page. The public surface is designed for two workflows:

- install the package: `npm install @aiuicomponents/components`
- copy a complete component into your own project

## Project status

The bilingual website, copy-paste bundles, and npm package expose the same 24 AIUI-original implementations across eleven navigation entries. AI-assisted originals use the same AIUI MIT license and public distribution path as the rest of the original catalog.

Morphing Search and Expandable Tabs are separate attributed third-party MIT entries under Search and Navigation. They are adapted from beUI by Saurabh Chauhan, retain `licenses/beui-MIT.txt`, and are never counted or labeled as AIUI-original.

Install the public package:

```bash
npm install @aiuicomponents/components
```

```jsx
import { ChatWorkspace, ChatComposer, PromptInput, PromptBar } from "@aiuicomponents/components";
import "@aiuicomponents/components/styles.css";

<ChatWorkspace locale="en" />
<ChatComposer locale="en" onSend={handleSend} />
<PromptInput locale="zh" onSubmit={handleSubmit} />
<PromptBar locale="zh" variant="Rounded" onSend={handleSend} />
```

Run it locally:

```bash
npm install
npm run dev
```

Each component page includes an interactive preview, props, package usage, complete copy-paste files, source, and license information.

## Release principles

- AIUI-original code is released under MIT.
- Components without a verified redistribution license are not copied into the package.
- Third-party component source enters the catalog only after source and redistribution-license review, with attribution and the original notice preserved.

## Documentation

- [Component documentation and copy-paste source](https://aiuicomponents.com/#elements)
- [npm package](https://www.npmjs.com/package/@aiuicomponents/components)
- [GitHub repository](https://github.com/connie918/aiui-components)
- Third-party notices are included with every published package.

For local verification, run `npm run test:copy`, `npm run test:sites`, and `npm run build`.

## Brand

Website: [aiuicomponents.com](https://aiuicomponents.com)

Package: `@aiuicomponents/components`

Languages: 中文 / English

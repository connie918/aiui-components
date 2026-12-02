import { ArrowUpRight, ChevronRight } from "lucide-react";
import { trackAiuiEvent } from "./analytics.js";
import { CodeBlock, Installation } from "./site-code.jsx";
import { siteLinks } from "./site-navigation.js";

const docsCopy = {
  en: {
    title: "Quick start",
    intro: "Install AIUI Components in a React project or copy a component into your own codebase.",
    example: "Use in React",
    exampleNote: "Chat Workspace starts with sample messages. Pass messages and onSend to connect it to your own conversation data.",
    component: "Open Chat Workspace",
    componentHint: "Try the preview and inspect its props and source files.",
    copy: "Copy a component",
    copyNote: "Open a component’s Copy-paste section, install its listed dependencies, and copy the files into your project. Keep the relative paths and include the license files.",
    browse: "Browse Elements",
  },
  zh: {
    title: "快速开始",
    intro: "在 React 项目中安装 AIUI Components，或将单个组件的完整源码复制到你的项目。",
    example: "在 React 中使用",
    exampleNote: "对话工作区默认显示示例消息。传入 messages 和 onSend，即可接入应用自己的对话数据。",
    component: "查看对话工作区",
    componentHint: "试用交互，查看 Props 和源码文件。",
    copy: "复制完整组件",
    copyNote: "在组件页找到「复制完整组件」，按页面提示安装依赖并复制文件。保留文件的相对路径，并一同复制许可证。",
    browse: "浏览组件",
  },
};

const resourcesCopy = {
  en: {
    title: "Resources",
    intro: "Find the package, source code, and issue tracker.",
    project: "Project links",
    npm: "Check published versions and package details.",
    github: "Browse the source code and project documentation.",
    issues: "Report a bug or request a component.",
  },
  zh: {
    title: "资源",
    intro: "查找安装包、项目源码和问题反馈入口。",
    project: "项目链接",
    npm: "查看已发布版本和包信息。",
    github: "浏览项目源码和说明。",
    issues: "反馈问题或提交组件需求。",
  },
};

const aboutCopy = {
  en: {
    title: "About AIUI Components",
    intro: "A React component library for AI products, with interactive previews and documentation in Chinese and English.",
    scope: "What’s included",
    scopeNote: "The library covers chat, prompts, streaming responses, citations, and agent workflows. Each component page shows how it behaves and how to use it in a project.",
    license: "Source and licensing",
    licenseNote: "Original components use the AIUI Components MIT license. Morphing Search and Expandable Tabs are adapted from beUI by Saurabh Chauhan and retain its MIT notice.",
    mit: "AIUI Components MIT license",
    notices: "Third-party notices",
  },
  zh: {
    title: "关于 AIUI Components",
    intro: "面向 AI 产品的 React 组件库，提供可交互预览和中英文文档。",
    scope: "组件覆盖范围",
    scopeNote: "组件覆盖对话、提示输入、流式回复、引用和智能体工作流。每个组件页都可以试用交互，并查看如何接入项目。",
    license: "源码与许可",
    licenseNote: "原创组件采用 AIUI Components 的 MIT 许可证。变形搜索和可展开标签改编自 Saurabh Chauhan 的 beUI，并随源码保留其 MIT 许可声明。",
    mit: "AIUI Components MIT 许可证",
    notices: "第三方许可声明",
  },
};

function LinkRows({ links, location }) {
  return (
    <ul className="site-link-list">
      {links.map(({ href, title, description }) => {
        const Icon = href.startsWith("https:") ? ArrowUpRight : ChevronRight;
        return (
          <li key={href}>
            <a href={href} onClick={href === siteLinks.npm ? () => trackAiuiEvent("npm_click", { location }) : undefined}>
              <span>
                <strong>{title}</strong>
                {description && <small>{description}</small>}
              </span>
              <Icon size={15} aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function PageHeading({ copy }) {
  return (
    <>
      <h1 id="site-page-title">{copy.title}</h1>
      <p className="lede">{copy.intro}</p>
    </>
  );
}

function Docs({ locale }) {
  const copy = docsCopy[locale];
  const code = `import { ChatWorkspace } from "@aiuicomponents/components";
import "@aiuicomponents/components/styles.css";

export default function App() {
  return <ChatWorkspace locale="${locale}" />;
}`;

  return (
    <>
      <PageHeading copy={copy} />
      <Installation locale={locale} location="docs" />
      <CodeBlock code={code} locale={locale} label={copy.example} componentId="chat-workspace" location="docs" />
      <p className="site-page-body">{copy.exampleNote}</p>
      <LinkRows links={[{ href: "#elements/chat-workspace", title: copy.component, description: copy.componentHint }]} />
      <section className="doc-section">
        <h2>{copy.copy}</h2>
        <p className="site-page-body">{copy.copyNote}</p>
        <LinkRows links={[{ href: "#elements", title: copy.browse }]} />
      </section>
    </>
  );
}

function Resources({ locale }) {
  const copy = resourcesCopy[locale];
  return (
    <>
      <PageHeading copy={copy} />
      <section className="doc-section">
        <h2>{copy.project}</h2>
        <LinkRows location="resources" links={[
          { href: siteLinks.npm, title: "npm", description: copy.npm },
          { href: siteLinks.repository, title: "GitHub", description: copy.github },
          { href: siteLinks.issues, title: "GitHub Issues", description: copy.issues },
        ]} />
      </section>
    </>
  );
}

function About({ locale }) {
  const copy = aboutCopy[locale];
  return (
    <>
      <PageHeading copy={copy} />
      <section className="doc-section">
        <h2>{copy.scope}</h2>
        <p className="site-page-body">{copy.scopeNote}</p>
      </section>
      <section className="doc-section">
        <h2>{copy.license}</h2>
        <p className="site-page-body">{copy.licenseNote}</p>
        <LinkRows links={[
          { href: siteLinks.license, title: copy.mit },
          { href: siteLinks.notices, title: copy.notices },
        ]} />
      </section>
    </>
  );
}

const pages = { docs: Docs, resources: Resources, about: About };

export function SitePage({ section, locale }) {
  const Page = pages[section];
  return (
    <main id={section} className="catalog-layout site-page-layout" aria-labelledby="site-page-title">
      <article className="site-page">
        <Page locale={locale} />
      </article>
    </main>
  );
}

import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const temporaryDirectory = await mkdtemp(join(tmpdir(), "aiui-public-package-"));
const npmCache = join(tmpdir(), "aiui-npm-cache");

const run = (command, args) => {
  const result = spawnSync(command, args, {
    cwd: temporaryDirectory,
    encoding: "utf8",
  });
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(" ")} failed:\n${result.stdout}\n${result.stderr}`);
  }
  return result.stdout;
};

try {
  await writeFile(join(temporaryDirectory, "package.json"), JSON.stringify({
    name: "aiui-public-package-verification",
    private: true,
    version: "1.0.0",
    type: "module",
  }, null, 2));

  run("npm", [
    "install",
    "--no-fund",
    "--no-audit",
    "--cache",
    npmCache,
    "@aiuicomponents/components@0.1.1",
    "react@19.2.0",
    "react-dom@19.2.0",
    "vite@6.4.3",
  ]);

  await writeFile(join(temporaryDirectory, "index.html"), '<div id="root"></div><script type="module" src="/main.jsx"></script>\n');
  await writeFile(join(temporaryDirectory, "main.jsx"), `import React from "react";
import { createRoot } from "react-dom/client";
import {
  AgentActivity,
  ChatWorkspace,
  Citations,
  LoadingStates,
  MessageScroller,
  PromptInput,
  StreamingResponse,
  TodoList,
  ToolApproval,
} from "@aiuicomponents/components";
import "@aiuicomponents/components/styles.css";

const components = [
  ChatWorkspace,
  MessageScroller,
  PromptInput,
  StreamingResponse,
  AgentActivity,
  TodoList,
  ToolApproval,
  LoadingStates,
  Citations,
];

createRoot(document.getElementById("root")).render(
  <main>{components.map((Component, index) => <Component key={index} locale="zh" />)}</main>,
);
`);

  const buildOutput = run(join(temporaryDirectory, "node_modules", ".bin", "vite"), ["build"]);
  process.stdout.write(buildOutput);
  process.stdout.write("Verified @aiuicomponents/components@0.1.1 from the public npm registry.\n");
} finally {
  await rm(temporaryDirectory, { recursive: true, force: true });
}

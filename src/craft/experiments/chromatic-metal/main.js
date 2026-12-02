// MIT License — Copyright (c) 2026 AIUI Components. See /LICENSE.
// Independent implementation. Visual reference: user-supplied @benjaminUXI image.
import aiuiLogo from "../../../assets/aiui-logo.png";
import "./styles.css";

const text = {
  zh: {
    back: "返回 Craft", lab: "材质实验", title: "金属反光按钮", locale: "EN",
    hint: "点击选择", selected: "已选择 · 再次点击取消",
    source: "按钮参考", reset: "重置", note: "Chromatic Metal · Craft",
  },
  en: {
    back: "Back to Craft", lab: "Material study", title: "Chromatic metal button", locale: "中文",
    hint: "Click to select", selected: "Selected · Click again to clear",
    source: "Button reference", reset: "Reset", note: "Chromatic Metal · Craft",
  },
};
let locale = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "zh";
const root = document.getElementById("root");
root.innerHTML = `
  <header class="lab-header">
    <a class="lab-brand" href="/craft/"><img alt="" width="28" height="28" /><span>AIUI Components</span></a>
    <span class="lab-divider" aria-hidden="true"></span>
    <span class="lab-name">Craft Lab</span>
    <button class="lab-locale" type="button"></button>
  </header>
  <main class="lab-main">
    <div class="lab-heading"><div><p class="lab-eyebrow"></p><h1></h1></div><button class="lab-reset" type="button"></button></div>
    <section class="metal-stage" aria-label="Chromatic Metal">
      <iframe class="metal-demo" src="/craft/demos/chromatic-metal.html" title="Static chromatic metal button" sandbox="allow-scripts"></iframe>
    </section>
    <div class="lab-caption"><p id="metal-status" role="status" aria-live="polite"></p><p class="lab-reference"></p></div>
    <p class="lab-note"></p>
  </main>
`;
root.querySelector(".lab-brand img").src = aiuiLogo;

const demo = root.querySelector(".metal-demo");
let selected = false;
function syncCopy() {
  const t = text[locale];
  document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  root.querySelector("h1").textContent = t.title;
  root.querySelector(".lab-eyebrow").textContent = t.lab;
  root.querySelector(".lab-locale").textContent = t.locale;
  root.querySelector(".lab-locale").setAttribute("aria-label", locale === "zh" ? "Switch to English" : "切换到中文");
  root.querySelector(".lab-reset").textContent = t.reset;
  root.querySelector(".lab-note").textContent = t.note;
  root.querySelector(".lab-brand").href = `/craft/?lang=${locale}#chromatic-metal`;
  root.querySelector(".lab-reference").textContent = `${t.source} · @benjaminUXI`;
  root.querySelector("#metal-status").textContent = selected ? t.selected : t.hint;
}
const controller = new AbortController();
window.addEventListener("message", (event) => {
  if (event.source !== demo.contentWindow || event.data?.type !== "aiui-craft:selection" || typeof event.data.selected !== "boolean") return;
  selected = event.data.selected;
  syncCopy();
}, { signal: controller.signal });
root.querySelector(".lab-reset").addEventListener("click", () => { selected = false; demo.src = "/craft/demos/chromatic-metal.html"; syncCopy(); });
root.querySelector(".lab-locale").addEventListener("click", () => {
  locale = locale === "zh" ? "en" : "zh";
  const url = new URL(location.href);
  url.searchParams.set("lang", locale);
  history.replaceState(null, "", url);
  syncCopy();
});
syncCopy();
if (import.meta.hot) import.meta.hot.dispose(() => controller.abort());

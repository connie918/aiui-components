const requests = new Map();

export function loadSource(entry) {
  const url = entry.preview.src;
  if (!requests.has(url)) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const request = fetch(url, { signal: controller.signal }).then(async (response) => {
      if (!response.ok) throw new Error("Source unavailable");
      const source = await response.text();
      if (!source.startsWith("<!doctype html>") || !source.includes(`id="${entry.preview.rootId}"`)) {
        throw new Error("Unexpected source response");
      }
      return source;
    }).catch((error) => {
      requests.delete(url);
      throw error;
    }).finally(() => clearTimeout(timer));
    requests.set(url, request);
  }
  return requests.get(url);
}

export async function writeClipboard(value) {
  const promise = Promise.resolve(value);
  // Start the clipboard write during the click, keeping activation on Safari
  // even when the source is still being fetched.
  if (navigator.clipboard?.write && typeof ClipboardItem !== "undefined") {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ "text/plain": promise.then((text) => new Blob([text], { type: "text/plain" })) }),
      ]);
      return;
    } catch {
      // Retry using the text API and then the local selection fallback.
    }
  }
  const text = await promise;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch {
    // Restricted browsers still get selectable source when copying fails.
  }
  const previous = document.activeElement;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("aria-label", "Copy content");
  field.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;font-size:16px";
  document.body.appendChild(field);
  try {
    field.select();
    if (!document.execCommand("copy")) throw new Error("Copy unavailable");
  } finally {
    field.remove();
    previous?.focus({ preventScroll: true });
  }
}

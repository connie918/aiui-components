import { track } from "@vercel/analytics";

export function trackAiuiEvent(name, properties = {}) {
  if (!import.meta.env.PROD) return;

  try {
    track(name, properties);
  } catch {
    // Analytics must never interrupt a catalog interaction.
  }
}

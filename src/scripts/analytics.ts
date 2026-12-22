/*
 * Yandex Metrika. The module does not start by itself: ./consent.ts calls
 * startAnalytics() only after the visitor clicks "Allow".
 *
 * The counter starts after the window `load` event, so it does not delay the first paint.
 * Session Replay (webvisor), the click map, and the link map are off.
 * There is no <noscript> pixel: it would load before consent.
 */
import { COUNTER_ID } from "@/data/analytics";

const TAG_URL = "https://mc.yandex.ru/metrika/tag.js";

type Ym = { (...args: unknown[]): void; a?: unknown[]; l?: number };

declare global {
  interface Window {
    ym?: Ym;
  }
}

let started = false;

/** Starts the counter once per page. Later calls do nothing. */
function start(id: number): void {
  if (started) return;
  started = true;
  const ym: Ym =
    window.ym ??
    ((...args: unknown[]) => {
      (ym.a ??= []).push(args);
    });
  ym.l = Date.now();
  window.ym = ym;

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = TAG_URL;
  document.head.append(tag);

  ym(id, "init", {
    webvisor: false,
    clickmap: false,
    trackLinks: false,
    accurateTrackBounce: true,
  });
}

/** Starts the counter after the `load` event. Call it only after the visitor allowed analytics. */
export function startAnalytics(): void {
  const id = COUNTER_ID;
  if (id === null) return;
  if (document.readyState === "complete") start(id);
  else window.addEventListener("load", () => start(id), { once: true });
}

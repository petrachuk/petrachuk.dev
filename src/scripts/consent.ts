/*
 * Consent notice for the analytics counter. The counter (./analytics.ts) starts only
 * after the visitor clicks "Allow" and is imported only then. The choice is kept in
 * localStorage. Behaviour as on sipora.petrachuk.dev
 * (SiporaWebsite/docs/analytics-plan.md, "Consent notice").
 */
type Choice = "granted" | "denied";

const STORAGE_KEY = "petrachuk-dev-analytics-consent";

let bar: HTMLElement | null = null;
let counterStarted = false; // The counter was requested on this page.
let sessionChoice: Choice | null = null; // The choice of this page if localStorage fails.
let fromFooter = false; // The notice was opened with the footer button.

const footerButton = document.querySelector<HTMLButtonElement>(
  "[data-consent-settings]",
);
const template =
  document.querySelector<HTMLTemplateElement>("#consent-template");

function toChoice(value: string | null): Choice | null {
  return value === "granted" || value === "denied" ? value : null;
}

function readChoice(): Choice | null {
  try {
    return toChoice(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

function writeChoice(value: Choice): void {
  sessionChoice = value;
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage is unavailable. The choice lasts for this page only.
  }
}

function startCounter(): void {
  if (counterStarted) return;
  counterStarted = true;
  // A blocked or failed analytics chunk must not break the notice or the footer button.
  import("./analytics")
    .then((analytics) => analytics.startAnalytics())
    .catch(() => {});
}

/** Removes the cookies and the storage keys of Metrika (names start with _ym). */
function clearMetrikaData(): void {
  const expired = "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0]!.trim();
    if (!name.startsWith("_ym")) continue;
    document.cookie = name + expired;
    document.cookie = `${name}${expired}; domain=${location.hostname}`;
    document.cookie = `${name}${expired}; domain=.petrachuk.dev`;
  }
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith("_ym")) localStorage.removeItem(key);
    }
  } catch {
    // Storage is unavailable. There is nothing to remove.
  }
}

function removeBar(): void {
  bar?.remove();
  bar = null;
  document.documentElement.classList.remove("has-consent-bar");
}

function focusAfterChoice(): void {
  const returnToFooter = fromFooter;
  fromFooter = false;
  if (returnToFooter && footerButton) {
    footerButton.focus();
    return;
  }
  const main = document.getElementById("main-content");
  if (main) {
    main.setAttribute("tabindex", "-1");
    main.focus({ preventScroll: true });
  }
}

function choose(value: Choice): void {
  writeChoice(value);
  removeBar();
  if (value === "granted") {
    startCounter();
    focusAfterChoice();
    return;
  }
  clearMetrikaData();
  if (counterStarted) {
    location.reload();
    return;
  }
  focusAfterChoice();
}

function showBar(opened: boolean): void {
  if (opened) fromFooter = true;
  if (bar) {
    bar.querySelector("button")?.focus();
    return;
  }
  const element = template?.content.firstElementChild?.cloneNode(true);
  if (!(element instanceof HTMLElement)) return;
  bar = element;

  const choice = readChoice() ?? sessionChoice;
  const state = bar.querySelector("[data-consent-state]");
  if (state && opened && choice) {
    state.textContent =
      choice === "granted"
        ? "Your current choice: Allow."
        : "Your current choice: Decline.";
  }
  for (const button of bar.querySelectorAll<HTMLButtonElement>(
    "[data-consent]",
  )) {
    button.addEventListener("click", () =>
      choose(button.dataset.consent as Choice),
    );
  }

  document.body.append(bar);
  document.documentElement.classList.add("has-consent-bar");
  if (opened) bar.querySelector("button")?.focus();
}

/**
 * Applies a choice that another tab or an earlier visit stored.
 * If this page started the counter and the choice is no longer "granted",
 * it removes the data and reloads.
 */
function applyChoice(choice: Choice | null): void {
  if (counterStarted && choice !== "granted") {
    clearMetrikaData();
    location.reload();
    return;
  }
  if (choice && bar) removeBar();
  if (choice === "granted") startCounter();
  else if (choice === "denied") clearMetrikaData();
}

window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  applyChoice(toChoice(event.newValue));
});

// A page restored from the back/forward cache keeps its old state.
window.addEventListener("pageshow", (event) => {
  if (event.persisted) applyChoice(readChoice() ?? sessionChoice);
});

if (footerButton) {
  footerButton.hidden = false;
  footerButton.addEventListener("click", () => showBar(true));
}
const stored = readChoice();
applyChoice(stored);
if (stored === null) showBar(false);

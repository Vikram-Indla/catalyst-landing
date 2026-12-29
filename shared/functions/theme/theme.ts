const changed = "catalyst-theme";
const stored = "catalyst-theme";

/** Calls back when the visitor, or their computer, changes the theme. */
export function subscribeTheme(notify: () => void): () => void {
  const system = matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener(changed, notify);
  system.addEventListener("change", notify);
  return () => {
    window.removeEventListener(changed, notify);
    system.removeEventListener("change", notify);
  };
}

/** True while the page is dark: by the visitor's choice, or by their computer's when they made none. */
export function isDark(): boolean {
  const { theme } = document.documentElement.dataset;
  return theme === undefined
    ? matchMedia("(prefers-color-scheme: dark)").matches
    : theme === "dark";
}

/** Sets the theme and remembers it on this device, where the browser allows it. */
export function setTheme(theme: "light" | "dark"): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(stored, theme);
  } catch {
    document.documentElement.dataset.themeKept = "false";
  }
  window.dispatchEvent(new Event(changed));
}

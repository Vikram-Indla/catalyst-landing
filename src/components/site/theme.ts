const THEME_EVENT = "catalyst-theme";

/** Calls back when the visitor changes the theme. */
export const subscribeTheme = (notify: () => void): (() => void) => {
  window.addEventListener(THEME_EVENT, notify);
  return () => window.removeEventListener(THEME_EVENT, notify);
};

export const isDark = (): boolean => document.documentElement.dataset.theme === "dark";

/** Sets the theme and remembers it on this device. */
export const setTheme = (theme: "light" | "dark"): void => {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("catalyst-theme", theme);
  } catch {}
  window.dispatchEvent(new Event(THEME_EVENT));
};

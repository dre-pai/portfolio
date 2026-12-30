export type Theme = "light" | "dark";

const KEY = "theme";

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#0e0e0e" : "#ffffff");
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Ignore storage failures; the in-page theme still updates.
  }
}

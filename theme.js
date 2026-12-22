// Light/dark mode. Follows the system setting until the visitor picks one,
// then remembers the choice. Loaded in <head> so the page never flashes.
(() => {
  const root = document.documentElement;

  // localStorage throws when storage is blocked; the toggle still works without it.
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch {}

  function currentTheme() {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  // Once a theme is picked, match the browser's toolbar colour to it.
  function syncThemeColor() {
    if (!root.dataset.theme) return;
    const { backgroundColor } = getComputedStyle(document.body);
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.content = backgroundColor;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    syncThemeColor();

    document.querySelector(".theme-toggle")?.addEventListener("click", () => {
      const next = currentTheme() === "light" ? "dark" : "light";
      root.dataset.theme = next;
      syncThemeColor();
      try {
        localStorage.setItem("theme", next);
      } catch {}
    });
  });
})();

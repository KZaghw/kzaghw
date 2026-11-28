(() => {
  const root = document.documentElement;
  const storageKey = "karim-site-theme";
  let theme = "dark";

  try {
    if (localStorage.getItem(storageKey) === "light") theme = "light";
  } catch {
    // The theme can still be toggled when browser storage is unavailable.
  }

  root.dataset.theme = theme;

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("[data-theme-toggle]");
    const update = () => {
      const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
      root.dataset.theme = theme;
      toggle.setAttribute("aria-label", label);
      toggle.title = label;
    };

    update();
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      theme = theme === "dark" ? "light" : "dark";
      update();
      try {
        localStorage.setItem(storageKey, theme);
      } catch {}
    });
  });
})();

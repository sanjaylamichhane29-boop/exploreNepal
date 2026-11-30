export function initTheme() {
  const button = document.querySelector(".theme-toggle");
  const saved = localStorage.getItem("explore-nepal-theme");
  if (saved === "dark") document.documentElement.dataset.theme = "dark";
  if (!button) return;
  button.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    if (dark) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    localStorage.setItem("explore-nepal-theme", dark ? "dark" : "light");
    button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  });
}

import { initNavigation } from "./modules/navigation.js";
import { initTheme } from "./modules/theme.js";
import { initSearch } from "./modules/search.js";
import { renderProvinces } from "./modules/provinces.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initTheme();
  initSearch();
  renderProvinces();
  const year = document.querySelector("#current-year");
  if (year) year.textContent = new Date().getFullYear();
});

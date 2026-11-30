const searchItems = [
  { title: "Geography of Nepal", description: "Mountains, rivers, lakes and landscapes", url: "pages/geography/index.html", terms: "land nature himalayas everest" },
  { title: "Culture and heritage", description: "Traditions, festivals, art and communities", url: "pages/culture/index.html", terms: "culture festivals people heritage" },
  { title: "Tourism in Nepal", description: "Destinations, trekking and travel ideas", url: "pages/tourism/index.html", terms: "travel places trekking tourism" },
  { title: "History of Nepal", description: "Explore the country's past and historical eras", url: "pages/history/index.html", terms: "history ancient malla lichhavi" },
  { title: "Provinces of Nepal", description: "Get to know all seven provinces", url: "pages/provinces/index.html", terms: "province regions koshi madhesh bagmati" },
  { title: "Districts of Nepal", description: "Browse Nepal's 77 districts", url: "pages/districts/index.html", terms: "districts map" }
];

export function initSearch() {
  const form = document.querySelector("#site-search");
  const input = document.querySelector("#search-input");
  const results = document.querySelector("#search-results");
  if (!form || !input || !results) return;

  function showResults(query) {
    const q = query.trim().toLowerCase();
    if (!q) { results.classList.remove("is-visible"); results.innerHTML = ""; return; }
    const matches = searchItems.filter(item =>
      `${item.title} ${item.description} ${item.terms}`.toLowerCase().includes(q)
    );
    results.innerHTML = matches.length
      ? matches.map(item => `<a class="search-result" href="${item.url}"><strong>${item.title}</strong><br><span>${item.description}</span></a>`).join("")
      : `<div class="empty-result">No matches yet. Try “culture”, “history” or “mountains”.</div>`;
    results.classList.add("is-visible");
  }

  input.addEventListener("input", () => showResults(input.value));
  form.addEventListener("submit", event => {
    event.preventDefault();
    showResults(input.value);
    const first = results.querySelector("a");
    if (first && input.value.trim()) window.location.href = first.href;
  });
  document.addEventListener("click", event => {
    if (!form.contains(event.target)) results.classList.remove("is-visible");
  });
}

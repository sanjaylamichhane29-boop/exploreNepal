const provincePages = {
  koshi: "koshi1.html",
  madhesh: "madhesh2.html",
  bagmati: "pages/provinces/bagmati.html",
  gandaki: "pages/provinces/gandaki.html",
  lumbini: "pages/provinces/lumbini.html",
  karnali: "pages/provinces/karnali.html",
  sudurpashchim: "pages/provinces/sudurpashchim.html"
};

<a class="province-item" href="${provincePages}"></a>

export async function renderProvinces() {
  const target = document.querySelector("#province-list");
  if (!target) return;
  try {
    const response = await fetch("./data/provinces.json");
    if (!response.ok) throw new Error("Could not load province data");
    const provinces = await response.json();
    target.innerHTML = provinces.map((province, index) => `
      <a class="province-item" href="kos.html"
      >
      
        <span class="province-index">${String(index + 1).padStart(2, "0")} / PROVINCE</span>
        <span class="province-name">${province.name}</span>
        <span class="province-headquarters">${province.headquarters}</span>
      </a>
    `).join("");
  } catch (error) {
    target.innerHTML = `<p class="empty-result">Province information could not be loaded. Run this site with a local development server.</p>`;
    console.error(error);
  }
}


// P.S. JS code is AI-generated while HTML and CSS is by me
const cards = Array.from(document.querySelectorAll(".card"));
const buttons = document.querySelectorAll("#category-buttons button");
const searchInput = document.querySelector("#search-bar input");

let activeCategory = "all";

cards.forEach((card) => {
  const title = card.querySelector(".text-container p")?.textContent || "";
  const desc = card.querySelectorAll(".text-container p")[1]?.textContent || "";
  const cat = card.dataset.category || "";
  const replaces = (card.dataset.replaces || "").replace(/,/g, " ");

  card._searchText = `${title} ${desc} ${cat} ${replaces}`.toLowerCase();
});

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();

  cards.forEach((card) => {
    const matchesCategory =
      activeCategory === "all" || card.dataset.category === activeCategory;
    const matchesSearch = query === "" || card._searchText.includes(query);

    card.style.display = matchesCategory && matchesSearch ? "" : "none";
  });
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("is-active"));

    btn.classList.add("is-active");

    activeCategory = btn.dataset.filter;
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);

document.querySelector('[data-filter="all"]').classList.add("is-active");
applyFilters();

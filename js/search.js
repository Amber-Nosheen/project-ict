function filterCatalogByKeyword(categoryName, keyword) {
  const cleanWord = String(keyword || "").toLowerCase().trim();
  const activeBtn = document.querySelector(".filter-btn.active");
  const activeSub = activeBtn ? activeBtn.getAttribute("data-filter") : "All";
  showProducts(categoryName, activeSub, cleanWord);
}

document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("categorySearchInput");
  const grid = document.getElementById("categoryProductsGrid");
  if (!searchInput || !grid) return;

  const category = grid.getAttribute("data-category");
  searchInput.addEventListener("keyup", function () {
    filterCatalogByKeyword(category, searchInput.value);
  });
});
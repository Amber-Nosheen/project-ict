function showProducts(categoryName, subFilter, searchQuery) {
  const grid = document.getElementById("categoryProductsGrid");
  if (!grid || typeof PRODUCTS_DATA === "undefined") return;

  const cleanQuery = (searchQuery || "").toLowerCase().trim();
  const activeSub = subFilter || "All";

  const filtered = PRODUCTS_DATA.filter(function (item) {
    const matchesCategory = item.category === categoryName;
    const matchesSub =
      activeSub === "All" ||
      item.subCategory.toLowerCase() === activeSub.toLowerCase();
    const matchesSearch =
      cleanQuery === "" ||
      item.name.toLowerCase().includes(cleanQuery) ||
      item.description.toLowerCase().includes(cleanQuery) ||
      item.subCategory.toLowerCase().includes(cleanQuery);

    return matchesCategory && matchesSub && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML =
      '<div class="empty-state"><h3>No items match your selection</h3><p>Try clearing your search or selecting another filter.</p></div>';
    return;
  }

  const cards = filtered.map(function (item) {
    const waLink = buildWhatsAppUrl(item.name, item.price, item.weight);
    return (
      '<article class="product-card reveal visible">' +
      '<div class="card-media">' +
      '<img src="' +
      item.image +
      '" alt="' +
      item.name +
      '" loading="lazy">' +
      '<span class="card-badge">' +
      item.badge +
      "</span>" +
      '<span class="card-price-tag">PKR ' +
      item.price +
      "</span>" +
      "</div>" +
      '<div class="card-content">' +
      '<span class="card-meta">' +
      item.subCategory +
      "</span>" +
      '<h3 class="card-title">' +
      item.name +
      "</h3>" +
      '<p class="card-desc">' +
      item.description +
      "</p>" +
      '<div class="card-footer-row">' +
      '<span class="card-weight">' +
      item.weight +
      "</span>" +
      '<a href="' +
      waLink +
      '" target="_blank" rel="noopener noreferrer" class="whatsapp-btn">Order on WhatsApp</a>' +
      "</div>" +
      "</div>" +
      "</article>"
    );
  });

  grid.innerHTML = cards.join("");
}

function initCategoryPage() {
  const grid = document.getElementById("categoryProductsGrid");
  if (!grid) return;

  const categoryName = grid.getAttribute("data-category");
  let currentSub = "All";
  let currentSearch = "";

  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      currentSub = btn.getAttribute("data-filter") || "All";
      showProducts(categoryName, currentSub, currentSearch);
    });
  });

  const searchInput = document.getElementById("categorySearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      currentSearch = searchInput.value;
      showProducts(categoryName, currentSub, currentSearch);
    });
  }

  showProducts(categoryName, currentSub, currentSearch);
}

document.addEventListener("DOMContentLoaded", initCategoryPage);
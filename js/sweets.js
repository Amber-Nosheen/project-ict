function initSweetsFilters() {
  const grid = document.getElementById("categoryProductsGrid");
  if (!grid || grid.getAttribute("data-category") !== "sweets") return;

  const pillsContainer = document.getElementById("sweetsFilterPills");
  if (!pillsContainer || typeof PRODUCTS_DATA === "undefined") return;

  const sweetItems = PRODUCTS_DATA.filter(function (item) {
    return item.category === "sweets";
  });

  const uniqueTypes = ["All"];
  sweetItems.forEach(function (item) {
    if (!uniqueTypes.includes(item.subCategory)) {
      uniqueTypes.push(item.subCategory);
    }
  });

  pillsContainer.innerHTML = uniqueTypes
    .map(function (typeName, idx) {
      const activeClass = idx === 0 ? " active" : "";
      return (
        '<button type="button" class="filter-btn' +
        activeClass +
        '" data-filter="' +
        typeName +
        '">' +
        typeName +
        "</button>"
      );
    })
    .join("");

  const buttons = pillsContainer.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("categorySearchInput");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      const query = searchInput ? searchInput.value : "";
      showProducts("sweets", btn.getAttribute("data-filter"), query);
    });
  });
}

document.addEventListener("DOMContentLoaded", initSweetsFilters);
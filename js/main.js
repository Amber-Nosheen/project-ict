function getGreetingMessage() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return "Good Morning — Freshly Baked & Steaming at SweetCrumb";
  } else if (hour >= 12 && hour < 17) {
    return "Good Afternoon — Sweet Treats, Mithai & Cafe Bites Ready";
  } else if (hour >= 17 && hour < 23) {
    return "Good Evening — Celebrate with Cakes, Savories & Kulfi";
  } else {
    return "Welcome to SweetCrumb — Plan Your Order for Tomorrow";
  }
}

function checkOpen() {
  const hour = new Date().getHours();
  const isOpen = hour >= 9 && hour < 23;
  const statusTexts = document.querySelectorAll(".js-open-status-text");
  const statusDots = document.querySelectorAll(".js-open-status-dot");

  for (let i = 0; i < statusTexts.length; i++) {
    statusTexts[i].textContent = isOpen
      ? "Open Now (9:00 AM - 11:00 PM)"
      : "Closed Now (Opens at 9:00 AM)";
  }

  statusDots.forEach(function (dot) {
    if (isOpen) {
      dot.classList.remove("closed");
    } else {
      dot.classList.add("closed");
    }
  });
}

function buildWhatsAppUrl(itemName, price, weight) {
  const cleanName = String(itemName).trim();
  const text =
    "Hello SweetCrumb, I would like to order: " +
    cleanName +
    " (" +
    weight +
    " - PKR " +
    price +
    ").";
  return "https://wa.me/" + SWEETCRUMB_WHATSAPP + "?text=" + encodeURIComponent(text);
}

function renderCategories() {
  const container = document.getElementById("categoryTilesContainer");
  if (!container || typeof CATEGORIES_DATA === "undefined") return;

  const tilesHtml = CATEGORIES_DATA.map(function (cat) {
    return (
      '<a href="' +
      cat.page +
      '" class="category-tile reveal">' +
      '<div class="tile-img-wrap">' +
      '<img src="' +
      cat.image +
      '" alt="' +
      cat.name +
      '" loading="lazy">' +
      '<span class="tile-count">' +
      cat.countLabel +
      "</span>" +
      "</div>" +
      '<div class="tile-body">' +
      "<div>" +
      "<h3>" +
      cat.name +
      "</h3>" +
      "<p>" +
      cat.description +
      "</p>" +
      "</div>" +
      '<span class="tile-link">Explore ' +
      cat.name +
      " -></span>" +
      "</div>" +
      "</a>"
    );
  });

  container.innerHTML = tilesHtml.join("");
}

function renderPopularItems() {
  const container = document.getElementById("popularProductsContainer");
  if (!container || typeof PRODUCTS_DATA === "undefined") return;

  const popularList = PRODUCTS_DATA.filter(function (item) {
    return item.popular === true;
  });

  let html = "";
  for (let i = 0; i < popularList.length; i++) {
    const item = popularList[i];
    const waLink = buildWhatsAppUrl(item.name, item.price, item.weight);
    html +=
      '<article class="product-card reveal">' +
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
      "</article>";
  }

  container.innerHTML = html;
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach(function (el) {
      el.classList.add("visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach(function (el) {
    observer.observe(el);
  });
}

function initCommonUI() {
  const greetingEl = document.getElementById("timeGreeting");
  if (greetingEl) {
    greetingEl.textContent = getGreetingMessage();
  }

  checkOpen();

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("open");
      const expanded = navLinks.classList.contains("open");
      menuToggle.setAttribute("aria-expanded", String(expanded));
    });
  }

  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("sweetcrumbTheme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggle) themeToggle.textContent = "Light Mode";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      localStorage.setItem("sweetcrumbTheme", isDark ? "dark" : "light");
      themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
    });
  }

  renderCategories();
  renderPopularItems();
  initScrollReveal();
}

document.addEventListener("DOMContentLoaded", initCommonUI);
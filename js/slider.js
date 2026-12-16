function initHeroSlideshow() {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".slider-dot");
  if (slides.length === 0) return;

  let currentIndex = 0;

  function goToSlide(index) {
    slides.forEach(function (slide) {
      slide.classList.remove("active");
    });
    dots.forEach(function (dot) {
      dot.classList.remove("active");
    });

    currentIndex = (index + slides.length) % slides.length;
    slides[currentIndex].classList.add("active");
    if (dots[currentIndex]) {
      dots[currentIndex].classList.add("active");
    }
  }

  dots.forEach(function (dot, idx) {
    dot.addEventListener("click", function () {
      goToSlide(idx);
    });
  });

  setInterval(function () {
    goToSlide(currentIndex + 1);
  }, 4500);
}

document.addEventListener("DOMContentLoaded", initHeroSlideshow);
<<<<<<< HEAD
let currentSlide = 0;
const slides = document.querySelectorAll(".carousel-item");
const indicators = document.querySelectorAll("[data-carousel-slide-to]");
const totalSlides = slides.length;

function updateSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (indicators[i]) {
      indicators[i].classList.remove("bg-white");
      indicators[i].classList.add("bg-white/50");
    }
  });

  slides[index].classList.add("active");
  if (indicators[index]) {
    indicators[index].classList.add("bg-white");
    indicators[index].classList.remove("bg-white/50");
  }
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateSlide(currentSlide);
}

function previousSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateSlide(currentSlide);
}

function goToSlide(index) {
  currentSlide = index;
  updateSlide(currentSlide);
}

// Auto-play carousel every 5 seconds
setInterval(nextSlide, 5000);

// Initialize first indicator
updateSlide(0);
=======
let currentSlide = 0;
const slides = document.querySelectorAll(".carousel-item");
const indicators = document.querySelectorAll("[data-carousel-slide-to]");
const totalSlides = slides.length;

function updateSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (indicators[i]) {
      indicators[i].classList.remove("bg-white");
      indicators[i].classList.add("bg-white/50");
    }
  });

  slides[index].classList.add("active");
  if (indicators[index]) {
    indicators[index].classList.add("bg-white");
    indicators[index].classList.remove("bg-white/50");
  }
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateSlide(currentSlide);
}

function previousSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateSlide(currentSlide);
}

function goToSlide(index) {
  currentSlide = index;
  updateSlide(currentSlide);
}

// Auto-play carousel every 5 seconds
setInterval(nextSlide, 5000);

// Initialize first indicator
updateSlide(0);
>>>>>>> 0a39115c3dbcdd43e23e0b02ce41146ba19fb4f6

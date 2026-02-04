<<<<<<< HEAD
const track = document.querySelector(".carousel-track");
const slides = Array.from(track.children);

slides.forEach(slide => {
  const clone = slide.cloneNode(true);
  track.appendChild(clone);
=======
const track = document.querySelector(".carousel-track");
const slides = Array.from(track.children);

slides.forEach(slide => {
  const clone = slide.cloneNode(true);
  track.appendChild(clone);
>>>>>>> 0a39115c3dbcdd43e23e0b02ce41146ba19fb4f6
});
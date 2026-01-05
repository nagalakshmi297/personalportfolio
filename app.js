// ===== Mobile Menu =====
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ===== Theme Toggle =====
const themeIcon = document.getElementById("themeIcon");

themeIcon.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  themeIcon.classList.toggle("fa-moon");
  themeIcon.classList.toggle("fa-sun");
});

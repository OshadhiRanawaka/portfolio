// Select the navbar
const navbar = document.getElementById("navbar");

// Add smooth scroll listener to modify navbar appearance
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

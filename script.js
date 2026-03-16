function toggleMenu() {
  const navLinks = document.getElementById("nav-links");
  navLinks.classList.toggle("show");
}

AOS.init({
  duration: 1000,
  once: true
});

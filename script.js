const menuBtn = document.getElementById("menuBtn");
const divlinks = document.getElementById("divlinks");

menuBtn.addEventListener("click", function () {
  const isOpen = divlinks.classList.toggle("active");
  menuBtn.classList.toggle("active", isOpen);
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
});

const links = document.querySelectorAll(".divlinks a");
links.forEach(function (link) {
  link.addEventListener("click", function () {
    divlinks.classList.remove("active");
    menuBtn.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Ouvrir le menu");
  });
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    divlinks.classList.remove("active");
    menuBtn.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Ouvrir le menu");
  }
});

window.addEventListener("resize", function () {
  if (window.innerWidth > 850) {
    divlinks.classList.remove("active");
    menuBtn.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Ouvrir le menu");
  }
});

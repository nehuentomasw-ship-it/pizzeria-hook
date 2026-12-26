
// FILTRO DEL MENU

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".menu-card");

filters.forEach((button) => {
  button.addEventListener("click", () => {

    const category = button.dataset.filter;

    filters.forEach((filter) => {
      filter.classList.remove("active");
    });

    button.classList.add("active");

    cards.forEach((card) => {

      const matches =
        category === "todos" ||
        card.dataset.category === category;

      card.classList.toggle("hidden", !matches);

    });

  });
});


// MENU PARA CELULARES

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {

  const isOpen = nav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CERRAR MENU AL SELECCIONAR UNA SECCION

document.querySelectorAll(".nav a").forEach((link) => {

  link.addEventListener("click", () => {

    nav.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");

  });

});


// ANIO AUTOMATICO

document.getElementById("year").textContent =
  new Date().getFullYear();


// ANIMACION DE APARICION

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

document.querySelectorAll(
  ".menu-card, .contact-card, .intro, .highlight-content"
).forEach((element) => {

  observer.observe(element);

});

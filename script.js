const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const filters = document.querySelectorAll(".filter-button");
const cards = document.querySelectorAll("[data-category]");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;

    cards.forEach((card) => {
      card.hidden = category !== "todos" && card.dataset.category !== category;
    });
  });
});

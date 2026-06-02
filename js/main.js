document.getElementById("year") &&
  (document.getElementById("year").textContent = new Date().getFullYear());

document.querySelectorAll("[data-nav-toggle]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const inner = document.getElementById("header-inner");
    const open = inner.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open);
  });
});
document.documentElement.classList.add("js");

function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("menu-principal");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initFooterYear() {
  document.querySelectorAll("[data-ano-atual]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

initMenu();
initFooterYear();

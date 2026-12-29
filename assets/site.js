document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }
});


// Get Connected notice: direct customers to join the hostel Wi-Fi first.
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("connect-message");
  if (!modal) return;
  const closeButtons = modal.querySelectorAll(".modal-close, .modal-ok");
  const openModal = () => {
    modal.classList.add("is-visible");
    modal.setAttribute("aria-hidden", "false");
    const ok = modal.querySelector(".modal-ok");
    if (ok) ok.focus();
  };
  const closeModal = () => {
    modal.classList.remove("is-visible");
    modal.setAttribute("aria-hidden", "true");
  };
  document.querySelectorAll(".get-connected-trigger").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      openModal();
    });
  });
  closeButtons.forEach(button => button.addEventListener("click", closeModal));
  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("is-visible")) closeModal();
  });
});

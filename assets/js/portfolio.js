(() => {
  "use strict";
  const menu = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#navigation");
  const closeMenu = () => {
    if (!menu || !navigation) return;
    menu.setAttribute("aria-expanded", "false");
    navigation.dataset.open = "false";
    menu.querySelector("span").textContent = "+";
  };
  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    navigation.dataset.open = String(open);
    menu.querySelector("span").textContent = open ? "−" : "+";
  });
  navigation
    ?.querySelectorAll("a")
    .forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menu?.getAttribute("aria-expanded") === "true"
    ) {
      closeMenu();
      menu.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) closeMenu();
  });
  const mobile = window.matchMedia("(max-width: 600px)");
  mobile.addEventListener("change", closeMenu);
  const filters = document.querySelector(".filters");
  if (filters) {
    filters.hidden = false;
    const cards = [...document.querySelectorAll(".project-card")];
    filters.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        filters
          .querySelectorAll("button")
          .forEach((item) =>
            item.setAttribute("aria-pressed", String(item === button)),
          );
        const filter = button.dataset.filter;
        cards.forEach((card) => {
          card.hidden = filter !== "all" && card.dataset.category !== filter;
        });
        const count = cards.filter((card) => !card.hidden).length;
        document.querySelector("#filter-status").textContent =
          `${count} ${count === 1 ? "project" : "projects"} shown`;
      });
    });
  }
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
  const copyButton = document.querySelector(".copy-email");
  if (copyButton && navigator.clipboard?.writeText) {
    copyButton.hidden = false;
    let reset;
    copyButton.addEventListener("click", async () => {
      const status = document.querySelector("#copy-status");
      try {
        await navigator.clipboard.writeText("mohammed.tamer06@gmail.com");
        copyButton.textContent = "Copied!";
        status.textContent = "Email address copied to clipboard.";
      } catch {
        status.textContent =
          "Copy unavailable. Use the email link above: mohammed.tamer06@gmail.com.";
        copyButton.textContent = "Use email link";
      }
      clearTimeout(reset);
      reset = setTimeout(() => {
        copyButton.textContent = "Copy email";
      }, 2500);
    });
  }
})();

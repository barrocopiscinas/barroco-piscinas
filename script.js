/* ── Contador animado ── */
const countUpEls = document.querySelectorAll(".count-up");
if (countUpEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const duration = 1500;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      }
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.6 });
  countUpEls.forEach((el) => observer.observe(el));
}

/* ── Hambúrguer ── */
const navToggle = document.querySelector("#navToggle");
const topnav    = document.querySelector("#topnav");
const topbar    = document.querySelector(".topbar");

if (navToggle && topnav) {
  navToggle.addEventListener("click", () => {
    const open = topbar.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open);
    navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });

  topnav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      topbar.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir menu");
    });
  });
}

const printButton = document.querySelector("#printCatalog");
const leadForm = document.querySelector("#leadForm");
const portfolioSection = document.querySelector("#portfolio");
const filterButtons = portfolioSection?.querySelectorAll(".filter-chip") || [];
const productCards = portfolioSection?.querySelectorAll(".product-card") || [];

if (printButton) {
  printButton.addEventListener("click", () => {
    window.print();
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    productCards.forEach((card) => {
      const matches = filter === "todos" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

if (leadForm) {
  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const condominio = document.querySelector("#condominio")?.value?.trim() || "";
    const responsavel = document.querySelector("#responsavel")?.value?.trim() || "";
    const cargo = document.querySelector("#cargo")?.value?.trim() || "";
    const telefone = document.querySelector("#telefone")?.value?.trim() || "";
    const necessidade = document.querySelector("#necessidade")?.value?.trim() || "";

    const message = [
      "Ol\u00E1, equipe Barroco Piscinas.",
      "",
      "Quero solicitar um atendimento para condom\u00EDnio.",
      condominio ? `Condom\u00EDnio: ${condominio}` : "",
      responsavel ? `Respons\u00E1vel: ${responsavel}` : "",
      cargo ? `Cargo: ${cargo}` : "",
      telefone ? `Telefone: ${telefone}` : "",
      necessidade ? `Necessidade: ${necessidade}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/5581984220179?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

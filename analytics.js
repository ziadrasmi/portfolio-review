(() => {
  const projects = new Set([
    "Lamaa", "Northline", "Briefly", "FileWizard", "Nawa"
  ]);

  const packages = new Set([
    "Starter", "Pro", "Premium", "Undecided"
  ]);

  const inquiry = document.querySelector("#project-inquiry");

  const page = inquiry ? "portfolio"
    : document.querySelector("#packages") ? "pricing" : "demo";

  function getCurrency() {
    const selected = document.querySelector(
      '.currency-switch button[aria-pressed="true"]'
    )?.dataset.currency;

    const fallback = new URLSearchParams(
      location.search
    ).get("currency");

    return (selected || fallback) === "EGP" ? "EGP" : "USD";
  }

  window.trackPortfolioEvent = (name, data = {}) => {
    const detail = {
      event: name,
      page,
      language: document.documentElement.lang === "ar" ? "ar" : "en",
      currency: getCurrency()
    };

    if (projects.has(data.project)) {
      detail.project = data.project;
    }

    if (packages.has(data.package)) {
      detail.package = data.package;
    }

    if (["ar", "en"].includes(data.chatLanguage)) {
      detail.chat_language = data.chatLanguage;
    }

    window.dispatchEvent(
      new CustomEvent("portfolio-analytics", { detail })
    );
  };

  document.addEventListener("click", event => {
    const link = event.target.closest?.("a[href]");

    if (!link) return;

    if (link.matches(".project-link")) {
      const project = link.closest(".project-card")
        ?.querySelector("h3")?.textContent.trim();

      if (projects.has(project)) {
        window.trackPortfolioEvent("view_project", { project });
      }
    }

    if (packages.has(link.dataset.package)) {
      window.trackPortfolioEvent("choose_package", {
        package: link.dataset.package
      });
    }

    const destination = new URL(link.href, location.href);

    if (
      destination.origin !== location.origin ||
      destination.protocol !== location.protocol
    ) return;

    const project = destination.searchParams.get("inspiration");

    if (projects.has(project)) {
      window.trackPortfolioEvent("request_similar_project", {
        project
      });
    }
  });

  if (inquiry) {
    let started = false;

    inquiry.addEventListener("focusin", event => {
      if (
        started ||
        !event.target.matches(
          "input:not([type='hidden']):not([hidden]), select, textarea"
        )
      ) return;

      started = true;

      window.trackPortfolioEvent("start_inquiry");
    });
  }

  const sections = new Map();

  const work = document.querySelector("#projects");
  const pricing = document.querySelector(
    inquiry ? "#pricing" : "#packages"
  );

  if (work) sections.set(work, "view_projects");
  if (pricing) sections.set(pricing, "view_pricing");

  if (sections.size && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        window.trackPortfolioEvent(sections.get(entry.target));
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -20% 0px" });

    sections.forEach((name, element) => {
      observer.observe(element);
    });
  }
})();
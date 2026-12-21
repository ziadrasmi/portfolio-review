(() => {
  const isDemoPage = (url) => /\/projects\/[^/]+\/[^/]*\.html$/.test(url.pathname);
  const arabicFile = (url) => /\/(index|pricing|privacy|terms)-ar\.html$/.test(url.pathname);

  function preservePreferences(event) {
    const link = event.target.closest?.("a[href]");

    if (!link || link.getAttribute("href").startsWith("#")) return;

    const current = new URL(window.location.href);
    const destination = new URL(link.href, current);

    if (
      destination.protocol !== current.protocol ||
      destination.origin !== current.origin ||
      !destination.pathname.endsWith(".html")
    ) return;

    const currency = document.querySelector(
      '.currency-switch button[aria-pressed="true"]'
    )?.dataset.currency || current.searchParams.get("currency");

    const requestedLanguage = link.dataset.siteLanguage;
    const currentLanguage = arabicFile(current) || current.searchParams.get("lang") === "ar"
      ? "ar"
      : "en";
    const language = requestedLanguage || currentLanguage;

    if (requestedLanguage) {
      current.searchParams.forEach((value, key) => {
        if (key !== "lang") destination.searchParams.set(key, value);
      });
      destination.hash = current.hash;
    }

    if (currency === "USD" || currency === "EGP") {
      destination.searchParams.set("currency", currency);
    }

    if (isDemoPage(destination)) {
      if (language === "ar") destination.searchParams.set("lang", "ar");
      else destination.searchParams.delete("lang");
    } else {
      // Both portfolio pages have matching English and Arabic filenames.
      destination.pathname = destination.pathname.replace(
        /\/(index|pricing|privacy|terms)(?:-ar)?\.html$/,
        (_, page) => `/${page}${language === "ar" ? "-ar" : ""}.html`
      );
      destination.searchParams.delete("lang");
    }

    link.href = destination.href;
  }

  document.addEventListener("pointerdown", preservePreferences);
  document.addEventListener("focusin", preservePreferences);
  document.addEventListener("click", preservePreferences);
})();

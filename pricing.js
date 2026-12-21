const arabicPage = document.documentElement.lang === "ar";
const portfolioPage = arabicPage ? "index-ar.html" : "index.html";

const currencyButtons = document.querySelectorAll(
  ".currency-switch button"
);

const priceElements = document.querySelectorAll(
  "[data-usd][data-egp]"
);

const packageButtons = document.querySelectorAll(
  "[data-package]"
);

const currencyNote = document.querySelector(
  "#currency-note"
);

const contactButton = document.querySelector(
  "#contact-button"
);

const backButton = document.querySelector(
  ".back-button"
);

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);


// Get currency from the page URL

const params = new URLSearchParams(window.location.search);

const requestedCurrency = params.get("currency");
let selectedCurrency = ["EGP", "USD"].includes(requestedCurrency)
  ? requestedCurrency
  : (arabicPage ? "EGP" : "USD");


// Format prices

function formatPrice(amount, currency) {

  const formattedAmount = Number(amount).toLocaleString("en-US");

  return currency === "EGP"
    ? `${formattedAmount} EGP`
    : `$${formattedAmount}`;

}


// Update currency

function updateCurrency(currency) {

  if (currency !== "USD" && currency !== "EGP") {
    return;
  }

  selectedCurrency = currency;

  document.body.dataset.currency = currency;


  // Update every price on the page

  priceElements.forEach((element) => {

    const amount = currency === "USD"
      ? element.dataset.usd
      : element.dataset.egp;

    const newPrice = formatPrice(amount, currency);

    if (element.textContent.trim() === newPrice) {
      return;
    }

    element.textContent = newPrice;

    // Animate package prices

    if (
      element.classList.contains("price") &&
      !prefersReducedMotion.matches
    ) {

      element.getAnimations().forEach((animation) => {
        animation.cancel();
      });

      element.animate(
        [
          {
            opacity: 0.3,
            transform: "translateY(5px)"
          },
          {
            opacity: 1,
            transform: "translateY(0)"
          }
        ],
        {
          duration: 250,
          easing: "ease-out"
        }
      );

    }

  });


  // Update active currency button

  currencyButtons.forEach((button) => {

    button.setAttribute(
      "aria-pressed",
      String(button.dataset.currency === currency)
    );

  });


  // Update pricing note

  currencyNote.textContent = arabicPage
    ? (currency === "EGP" ? "أسعار محلية ثابتة لمصر · سعر المشروع يُسدّد على مراحل" : "التسعير الدولي · سعر المشروع يُسدّد على مراحل")
    : (currency === "EGP" ? "Fixed local pricing for Egypt · Project fee paid in stages" : "International pricing · Project fee paid in stages");


  // Update package inquiry links

  packageButtons.forEach((button) => {

    const query = new URLSearchParams({
      currency: currency,
      package: button.dataset.package
    });

    button.href =
      `${portfolioPage}?${query.toString()}#project-inquiry`;

  });


  // Preserve currency when returning to the portfolio

  contactButton.href =
    `${portfolioPage}?currency=${currency}#contact`;

  backButton.href =
    `${portfolioPage}?currency=${currency}#pricing`;


  // Preserve currency when refreshing the page

  const url = new URL(window.location.href);

  url.searchParams.set("currency", currency);

  if (url.href !== window.location.href) {

    try {
      history.replaceState(null, "", url);
    } catch {
      // Currency switching still works for local files.
    }

  }

}


// Currency button listeners

currencyButtons.forEach((button) => {

  button.addEventListener("click", () => {

    updateCurrency(button.dataset.currency);

  });

});


// Initialize prices

updateCurrency(selectedCurrency);


// Scroll reveal animations

const revealSections = document.querySelectorAll(".reveal");

if (
  !prefersReducedMotion.matches &&
  "IntersectionObserver" in window
) {

  const observer = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.08
    }
  );

  revealSections.forEach((section) => {

    observer.observe(section);

  });

}
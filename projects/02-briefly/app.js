const monthlyButton = document.querySelector("#billing-monthly");
const annualButton = document.querySelector("#billing-annual");

const starterPrice = document.querySelector("#starter-price");
const studioPrice = document.querySelector("#studio-price");

const starterBilling = document.querySelector("#starter-billing");
const studioBilling = document.querySelector("#studio-billing");

const billingPeriods = document.querySelectorAll("#pricing .billing-period");

function updateBilling(period) {
  let periodText;

  if (period === "annual") {
    starterPrice.textContent = "$120";
    studioPrice.textContent = "$240";

    starterBilling.textContent =
      "Billed annually. Equivalent to $10/month.";

    studioBilling.textContent =
      "Billed annually. Equivalent to $20/month.";

    periodText = "/year";

    monthlyButton.setAttribute("aria-pressed", "false");
    annualButton.setAttribute("aria-pressed", "true");
  } else {
    starterPrice.textContent = "$12";
    studioPrice.textContent = "$24";

    starterBilling.textContent = "Billed monthly.";
    studioBilling.textContent = "Billed monthly.";

    periodText = "/month";

    monthlyButton.setAttribute("aria-pressed", "true");
    annualButton.setAttribute("aria-pressed", "false");
  }

  billingPeriods.forEach(function (element) {
    element.textContent = periodText;
  });
}

monthlyButton.addEventListener("click", function () {
  updateBilling("monthly");
});

annualButton.addEventListener("click", function () {
  updateBilling("annual");
});

updateBilling("monthly");

monthlyButton.disabled = false;
annualButton.disabled = false;
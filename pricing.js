const PRICING_MATRIX = {
  tiers: {
    starter: { baseMonthlyInr: 7200 },
    growth: { baseMonthlyInr: 18000 },
    enterprise: { baseMonthlyInr: 48000 }
  },

  billing: {
    monthly: { multiplier: 1, suffix: "/mo" },
    annual: { multiplier: 12 * 0.8, suffix: "/yr" }
  },

  currency: {
    INR: {
      symbol: "₹",
      fxFromInr: 1,
      regionalTariff: 1,
      locale: "en-IN"
    },
    USD: {
      symbol: "$",
      fxFromInr: 0.012,
      regionalTariff: 1.08,
      locale: "en-US"
    },
    EUR: {
      symbol: "€",
      fxFromInr: 0.011,
      regionalTariff: 1.04,
      locale: "de-DE"
    }
  }
};

const pricingState = {
  billing: "monthly",
  currency: "INR"
};

const billingButtons = document.querySelectorAll("[data-billing]");
const currencySelect = document.querySelector("[data-currency]");
const priceNodes = document.querySelectorAll("[data-price]");
const suffixNodes = document.querySelectorAll("[data-price-suffix]");

function calculatePrice(tierKey) {
  const tier = PRICING_MATRIX.tiers[tierKey];
  const billing = PRICING_MATRIX.billing[pricingState.billing];
  const currency = PRICING_MATRIX.currency[pricingState.currency];

  const value =
    tier.baseMonthlyInr *
    billing.multiplier *
    currency.fxFromInr *
    currency.regionalTariff;

  if (pricingState.currency === "INR") {
    return Math.round(value / 100) * 100;
  }

  return Math.round(value);
}

function formatPrice(value) {
  const currency = PRICING_MATRIX.currency[pricingState.currency];

  return `${currency.symbol}${new Intl.NumberFormat(currency.locale, {
    maximumFractionDigits: 0
  }).format(value)}`;
}

function updatePriceTextOnly() {
  priceNodes.forEach((node) => {
    const tierKey = node.dataset.price;
    node.textContent = formatPrice(calculatePrice(tierKey));
  });

  suffixNodes.forEach((node) => {
    node.textContent = PRICING_MATRIX.billing[pricingState.billing].suffix;
  });
}

billingButtons.forEach((button) => {
  button.addEventListener("click", () => {
    pricingState.billing = button.dataset.billing;

    billingButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    updatePriceTextOnly();
  });
});

currencySelect.addEventListener("change", () => {
  pricingState.currency = currencySelect.value;
  updatePriceTextOnly();
});

updatePriceTextOnly();
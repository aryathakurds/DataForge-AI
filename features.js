const bentoCards = document.querySelectorAll("[data-feature-card]");
const accordionItems = document.querySelectorAll(".accordion-item");
const accordionButtons = document.querySelectorAll(".accordion-trigger");
const mobileQuery = window.matchMedia("(max-width: 860px)");

let activeFeatureIndex = 0;

function setActiveFeature(index) {
  activeFeatureIndex = index;

  bentoCards.forEach((card, cardIndex) => {
    card.classList.toggle("is-active", cardIndex === activeFeatureIndex);
  });

  accordionItems.forEach((item, itemIndex) => {
    const isOpen = itemIndex === activeFeatureIndex;

    item.classList.toggle("is-open", isOpen);
    accordionButtons[itemIndex].setAttribute("aria-expanded", String(isOpen));
  });
}

bentoCards.forEach((card, index) => {
  card.addEventListener("mouseenter", () => setActiveFeature(index));
  card.addEventListener("focus", () => setActiveFeature(index));
  card.addEventListener("click", () => setActiveFeature(index));
});

accordionButtons.forEach((button, index) => {
  button.addEventListener("click", () => setActiveFeature(index));
});

mobileQuery.addEventListener("change", () => {
  setActiveFeature(activeFeatureIndex);
});

setActiveFeature(activeFeatureIndex);
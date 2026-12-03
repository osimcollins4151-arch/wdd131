document.querySelectorAll(".identification-card").forEach((card) => {
  const revealButton = card.querySelector(".reveal-button");
  const answer = card.querySelector(".identification-answer");
  const moreButton = card.querySelector(".more-button");
  const moreContent = card.querySelector(".more-content");

  revealButton.addEventListener("click", () => {
    const isExpanded = revealButton.getAttribute("aria-expanded") === "true";
    revealButton.setAttribute("aria-expanded", String(!isExpanded));
    revealButton.textContent = isExpanded ? "Reveal answer" : "Hide answer";
    answer.hidden = isExpanded;
  });

  moreButton.addEventListener("click", () => {
    const isExpanded = moreButton.getAttribute("aria-expanded") === "true";
    moreButton.setAttribute("aria-expanded", String(!isExpanded));
    moreButton.textContent = isExpanded ? "Show more" : "Show less";
    moreContent.hidden = isExpanded;
  });
});

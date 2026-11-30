const reviewCountKey = "wdd131-review-count";
const formData = new URLSearchParams(window.location.search);
const isSubmittedReview =
  Boolean(formData.get("product")) &&
  Boolean(formData.get("rating")) &&
  Boolean(formData.get("installation-date"));

let reviewCount = Number(localStorage.getItem(reviewCountKey)) || 0;
const confirmationMessage = document.querySelector("#confirmation-message");

if (isSubmittedReview) {
  reviewCount += 1;
  localStorage.setItem(reviewCountKey, String(reviewCount));
  confirmationMessage.textContent = "Your review has been recorded. Thank you!";
} else {
  confirmationMessage.textContent =
    "Submit the product review form to record a review.";
}

document.querySelector("#review-count").textContent = String(reviewCount);

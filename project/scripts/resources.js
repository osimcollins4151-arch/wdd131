const searchInput = document.querySelector("#resource-search");
const categoryFilter = document.querySelector("#category-filter");
const favoritesOnly = document.querySelector("#favorites-only");
const resourceCards = [...document.querySelectorAll(".resource-card")];
const resourceStatus = document.querySelector("#resource-status");
const noResources = document.querySelector("#no-resources");
const requestForm = document.querySelector("#resource-request-form");
const requestStatus = document.querySelector("#request-status");
const favoritesKey = "ict-learning-resource-favorites";
const requestsKey = "ict-learning-resource-requests";
let favoriteIds = new Set();
let storageAvailable = true;
let favoriteStorageWarning = "";

function reportStorageError(message, error) {
  console.error(message, error);
  storageAvailable = false;
  favoriteStorageWarning =
    "This browser is not allowing saved favorites. You can still search and open resources.";
}

function loadFavorites() {
  try {
    const savedFavorites = localStorage.getItem(favoritesKey);
    if (savedFavorites === null) return;

    const parsedFavorites = JSON.parse(savedFavorites);
    if (!Array.isArray(parsedFavorites) || !parsedFavorites.every((id) => typeof id === "string")) {
      throw new TypeError("Saved favorites must be a list of resource IDs.");
    }

    favoriteIds = new Set(parsedFavorites);
  } catch (error) {
    reportStorageError("Saved resource favorites could not be read.", error);
  }
}

function updateFavoriteButtons() {
  document.querySelectorAll(".favorite-button").forEach((button) => {
    const isFavorite = favoriteIds.has(button.dataset.favoriteId);
    button.setAttribute("aria-pressed", String(isFavorite));
    button.textContent = isFavorite ? "★ Remove favorite" : "☆ Save favorite";
  });
}

function filterResources() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const category = categoryFilter.value;
  let visibleCount = 0;

  resourceCards.forEach((card) => {
    const matchesQuery = card.textContent.toLocaleLowerCase().includes(query);
    const matchesCategory = category === "all" || card.dataset.category === category;
    const matchesFavorite = !favoritesOnly.checked || favoriteIds.has(card.querySelector(".favorite-button").dataset.favoriteId);
    const isVisible = matchesQuery && matchesCategory && matchesFavorite;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  noResources.hidden = visibleCount > 0;
  const countMessage = `${visibleCount} ${visibleCount === 1 ? "resource" : "resources"} shown.`;
  resourceStatus.textContent = [countMessage, favoriteStorageWarning].filter(Boolean).join(" ");
}

function toggleFavorite(event) {
  const button = event.target.closest(".favorite-button");
  if (!button) return;

  const favoriteId = button.dataset.favoriteId;
  if (favoriteIds.has(favoriteId)) {
    favoriteIds.delete(favoriteId);
  } else {
    favoriteIds.add(favoriteId);
  }

  if (storageAvailable) {
    try {
      localStorage.setItem(favoritesKey, JSON.stringify([...favoriteIds]));
    } catch (error) {
      reportStorageError("The resource favorite could not be saved.", error);
    }
  }

  updateFavoriteButtons();
  filterResources();
}

function loadPreviousRequest() {
  try {
    const savedRequests = localStorage.getItem(requestsKey);
    if (savedRequests !== null) {
      requestStatus.textContent = "A resource request has previously been saved in this browser.";
    }
  } catch (error) {
    console.error("Previously saved resource requests could not be read.", error);
    requestStatus.textContent = "This browser is not allowing saved resource requests.";
  }
}

function saveResourceRequest(event) {
  event.preventDefault();
  const formData = new FormData(requestForm);
  const request = {
    name: formData.get("name").trim(),
    email: formData.get("email").trim(),
    topic: formData.get("topic"),
    comments: formData.get("comments").trim(),
    savedAt: new Date().toISOString(),
  };

  try {
    const savedRequests = JSON.parse(localStorage.getItem(requestsKey) || "[]");
    if (!Array.isArray(savedRequests)) {
      throw new TypeError("Saved resource requests must be a list.");
    }
    savedRequests.push(request);
    localStorage.setItem(requestsKey, JSON.stringify(savedRequests));
    requestStatus.textContent = "Your request is saved on this device only. It has not been sent to the site owner.";
    requestForm.reset();
  } catch (error) {
    console.error("The resource request could not be saved.", error);
    requestStatus.textContent = "The request could not be saved in this browser. Please try again later.";
  }
}

loadFavorites();
updateFavoriteButtons();
filterResources();
loadPreviousRequest();

searchInput.addEventListener("input", filterResources);
categoryFilter.addEventListener("change", filterResources);
favoritesOnly.addEventListener("change", filterResources);
document.querySelector("#resource-list").addEventListener("click", toggleFavorite);
requestForm.addEventListener("submit", saveResourceRequest);

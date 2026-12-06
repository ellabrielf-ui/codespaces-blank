const favoriteButtons = 
document.querySelectorAll(".favorite-btn");

let favorites = JSON.parse(
  localStorage.getItem("bakeryFavorites") || 
"[]"
);

function saveFavorites() {
  localStorage.setItem(
    "bakeryFavorites",
    JSON.stringify(favorites)
  );
}

function updateButtons() {
  favoriteButtons.forEach(function(button) {
    const product = button.dataset.product;

    if (favorites.includes(product)) {
      button.textContent = "Saved to Favorites";
      button.setAttribute("aria-pressed", 
"true");
    } else {
      button.textContent = "Save to Favorites";
      button.setAttribute("aria-pressed", 
"false");
    }
  });
}

function toggleFavorite(product) {
  if (favorites.includes(product)) {
    favorites = favorites.filter(function(item) {
      return item !== product;
    });
  } else {
    favorites.push(product);
  }

  saveFavorites();
  updateButtons();
}

favoriteButtons.forEach(function(button) {
  button.addEventListener("click", function() 
{
    toggleFavorite(button.dataset.product);
  });
});

updateButtons();
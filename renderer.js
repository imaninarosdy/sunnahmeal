window.addToPlanner = function(recipe) {
  if (!recipe || !recipe.title) return;

  const plans = JSON.parse(localStorage.getItem("mealPlans") || "[]");

  const recipeData = {
    recipeTitle: recipe.title,
    image: recipe.image,
    used: recipe.usedIngredients.map(i => i.name),
    missed: recipe.missedIngredients.map(i => i.name)
  };

  plans.push(recipeData);
  localStorage.setItem("mealPlans", JSON.stringify(plans));

  alert(`Added "${recipe.title}" to your weekly plan!`);
};
function searchRecipes() {
  const ingredient = document.getElementById("ingredient").value.trim();
  if (!ingredient) {
    alert("Please enter an ingredient!");
    return;
  }

  const apiKey = "86cc8e2038c1447e9d86ea1951e58250"; 
  const url = `https://api.spoonacular.com/recipes/findByIngredients?apiKey=${apiKey}&ingredients=${encodeURIComponent(ingredient)}&number=5`;

  fetch(url)
    .then(res => res.json())
    .then(data => displayRecipes(data, apiKey))
    .catch(err => {
      console.error("Error fetching recipes:", err);
      alert("Failed to load recipes. Check your internet or API key.");
    });
}

// ---------------------------
// Display recipes on search.html
// ---------------------------
function displayRecipes(recipes, apiKey) {
  const recipesDiv = document.getElementById("recipes");
  recipesDiv.innerHTML = "";

  if (!recipes || recipes.length === 0) {
    recipesDiv.innerHTML = "<p>No recipes found.</p>";
    return;
  }

  recipes.forEach(recipe => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}">
      <h3>${recipe.title}</h3>
      <p><b>Used:</b> ${recipe.usedIngredients.map(i => i.name).join(", ")}</p>
      <p><b>Missing:</b> ${recipe.missedIngredients.map(i => i.name).join(", ")}</p>
      <p id="likes-${recipe.id}">Loading likes...</p>
    `;

    const button = document.createElement("button");
    button.textContent = "Add to Weekly Plan";
    button.addEventListener("click", () => {
    window.addToPlanner(recipe);
});
    card.appendChild(button);
    recipesDiv.appendChild(card);

    // Fetch likes
    fetch(`https://api.spoonacular.com/recipes/${recipe.id}/information?apiKey=${apiKey}`)
      .then(res => res.json())
      .then(details => {
        document.getElementById(`likes-${recipe.id}`).innerHTML = `<b>Likes:</b> ${details.aggregateLikes || 0}`;
      })
      .catch(() => {
        document.getElementById(`likes-${recipe.id}`).innerHTML = `<b>Likes:</b> N/A`;
      });
  });
}

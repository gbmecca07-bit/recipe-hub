(function () {
  const params = new URLSearchParams(window.location.search);
  const recipeId = params.get("id") || "chili-cabbage";
  const recipe = RECIPES[recipeId];

  if (!recipe) {
    document.getElementById("recipe-title").textContent = "Recipe Not Found";
    document.getElementById("recipe-summary").innerHTML =
      'Return to <a href="lunch-potato.html" class="recipe-link">Baked Potato Toppings</a> to pick a recipe.';
    return;
  }

  document.title = `${recipe.title} | Kitchen & Meal Prep`;
  document.getElementById("crumb-title").textContent = recipe.title;
  document.getElementById("recipe-title").textContent = recipe.title;
  document.getElementById("recipe-summary").textContent = recipe.summary;
  document.getElementById("your-portion-text").textContent = recipe.yourPortion;
  document.getElementById("your-portion-macros").textContent = recipe.yourMacros;
  document.getElementById("his-portion-text").textContent = recipe.hisPortion;
  document.getElementById("his-portion-macros").textContent = recipe.hisMacros;

  const ingredientListEl = document.getElementById("ingredient-list");
  const instructionListEl = document.getElementById("instruction-list");
  const multiplierInput = document.getElementById("batch-multiplier");
  const servingsReadout = document.getElementById("servings-readout");

  function formatQuantity(val) {
    if (Number.isInteger(val)) return val.toString();
    const rounded = Math.round(val * 100) / 100;
    return rounded.toString();
  }

  function renderIngredients(multiplier) {
    ingredientListEl.innerHTML = "";
    recipe.ingredients.forEach((item) => {
      const li = document.createElement("li");
      if (typeof item.qty === "number") {
        const scaled = formatQuantity(item.qty * multiplier);
        li.innerHTML = `<span class="qty-highlight">${scaled}</span> <span><strong>${item.unit}</strong> ${item.name}</span>`;
      } else {
        li.innerHTML = `<span class="qty-highlight">—</span> <span>${item.name}</span>`;
      }
      ingredientListEl.appendChild(li);
    });

    const yourCount = formatQuantity(5 * multiplier);
    const hisCount = formatQuantity(5 * multiplier);
    const totalCount = formatQuantity(10 * multiplier);
    servingsReadout.innerHTML = `Makes <strong>${yourCount} servings for you</strong> + <strong>${hisCount} servings for him</strong> (${totalCount} potatoes total)`;
  }

  recipe.instructions.forEach((step) => {
    const li = document.createElement("li");
    li.textContent = step;
    instructionListEl.appendChild(li);
  });

  renderIngredients(1);

  multiplierInput.addEventListener("input", () => {
    const val = parseFloat(multiplierInput.value);
    if (!isNaN(val) && val > 0) {
      renderIngredients(val);
    }
  });

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mult = parseFloat(btn.getAttribute("data-mult"));
      multiplierInput.value = mult;
      renderIngredients(mult);
    });
  });
})();
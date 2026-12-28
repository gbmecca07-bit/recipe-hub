(function () {
  const params = new URLSearchParams(window.location.search);
  const recipeId = params.get("id") || "chili-cabbage";
  const baseType = params.get("base") === "rice" ? "rice" : "potato";
  const recipe = RECIPES[recipeId];

  if (!recipe) {
    document.getElementById("recipe-title").textContent = "Recipe Not Found";
    document.getElementById("recipe-summary").innerHTML =
      'Return to <a href="lunch-potato.html" class="recipe-link">Lunch: Potato</a> or <a href="lunch-rice.html" class="recipe-link">Lunch: Rice</a>.';
    return;
  }

  let currentMultiplier = 1;

  // Setup Base Switcher links & Breadcrumb
  const isRice = baseType === "rice";
  document.getElementById("crumb-parent").textContent = isRice ? "Lunch: Rice" : "Lunch: Potato";
  document.getElementById("crumb-parent").href = isRice ? "lunch-rice.html" : "lunch-potato.html";

  const switchPotato = document.getElementById("switch-potato");
  const switchRice = document.getElementById("switch-rice");
  switchPotato.href = `recipe.html?id=${recipeId}&base=potato`;
  switchRice.href = `recipe.html?id=${recipeId}&base=rice`;
  if (isRice) {
    switchRice.classList.add("primary");
  } else {
    switchPotato.classList.add("primary");
  }

  // Populate Title & Dual Portions
  const displayTitle = isRice ? `${recipe.title} (Rice Bowl)` : recipe.title;
  document.title = `${displayTitle} | Kitchen & Meal Prep`;
  document.getElementById("crumb-title").textContent = displayTitle;
  document.getElementById("recipe-title").textContent = displayTitle;
  document.getElementById("recipe-summary").textContent = recipe.summary;

  document.getElementById("your-portion-text").textContent = isRice
    ? `${recipe.yourToppingText} + 1/2 cup cooked white or brown rice`
    : `${recipe.yourToppingText} + 5–6 oz baked potato`;
  document.getElementById("your-portion-macros").textContent = isRice
    ? recipe.yourRiceMacros
    : recipe.yourPotatoMacros;

  document.getElementById("his-portion-text").textContent = isRice
    ? `${recipe.hisToppingText} + 1 cup cooked white or brown rice`
    : `${recipe.hisToppingText} + 10–12 oz baked potato`;
  document.getElementById("his-portion-macros").textContent = isRice
    ? recipe.hisRiceMacros
    : recipe.hisPotatoMacros;

  const ingredientListEl = document.getElementById("ingredient-list");
  const instructionListEl = document.getElementById("instruction-list");
  const servingsReadout = document.getElementById("servings-readout");
  const openBtn = document.getElementById("open-multiplier-dialog");
  const dialog = document.getElementById("multiplier-dialog");
  const form = document.getElementById("multiplier-form");
  const dialogInput = document.getElementById("dialog-multiplier-input");
  const cancelBtn = document.getElementById("cancel-multiplier-dialog");

  function fmt(val) {
    if (Number.isInteger(val)) return val.toString();
    return (Math.round(val * 100) / 100).toString();
  }

  function renderIngredients(multiplier) {
    ingredientListEl.innerHTML = "";
    const baseItems = isRice
      ? [
          { qty: 2.5, unit: "cups cooked", name: "white or brown rice (1/2 cup each for Your 5 Portions)" },
          { qty: 5, unit: "cups cooked", name: "white or brown rice (1 cup each for His 5 Portions)" },
          { qty: 2.5, unit: "cups dry", name: "uncooked rice total (yields ~7.5 cups cooked)" }
        ]
      : [
          { qty: 5, unit: "small/med (5–6 oz each)", name: "Russet or Yukon Gold potatoes (for Your Portions)" },
          { qty: 5, unit: "large (10–12 oz each)", name: "Russet potatoes (for His Portions)" }
        ];

    const allItems = [...baseItems, ...recipe.ingredients];

    allItems.forEach((item) => {
      const li = document.createElement("li");
      if (typeof item.qty === "number") {
        const scaled = fmt(item.qty * multiplier);
        li.innerHTML = `<span class="qty-highlight">${scaled}</span> <span><strong>${item.unit}</strong> ${item.name}</span>`;
      } else {
        li.innerHTML = `<span class="qty-highlight">—</span> <span>${item.name}</span>`;
      }
      ingredientListEl.appendChild(li);
    });

    const yourCount = fmt(5 * multiplier);
    const hisCount = fmt(5 * multiplier);
    const baseLabel = isRice ? "rice bowls" : "potatoes";
    servingsReadout.innerHTML = `Batch: <strong>${fmt(multiplier)}×</strong> — <strong>${yourCount} servings for you</strong> + <strong>${hisCount} servings for him</strong> (${fmt(10 * multiplier)} ${baseLabel} total)`;
    openBtn.textContent = `Edit Multiplier (${fmt(multiplier)}×)`;
  }

  // Instructions (Swap Step 1 based on Potato vs Rice)
  const baseStep = isRice
    ? "Cook the 2.5 cups dry white or brown rice according to package or Instant Pot instructions (yields ~7.5 cups cooked). Divide into 5 bowls with 1/2 cup rice (yours) and 5 bowls with 1 cup rice (his)."
    : "Bake the 5 smaller potatoes (5–6 oz each) and 5 larger potatoes (10–12 oz each) at 400°F for 45–60 minutes (or in an Instant Pot/air fryer) until fork-tender.";

  [baseStep, ...recipe.instructions].forEach((step) => {
    const li = document.createElement("li");
    li.textContent = step;
    instructionListEl.appendChild(li);
  });

  renderIngredients(currentMultiplier);

  // Dialog Open / Cancel / Preset / Submit
  openBtn.addEventListener("click", () => {
    dialogInput.value = currentMultiplier;
    dialog.showModal();
    dialogInput.select();
  });

  cancelBtn.addEventListener("click", () => dialog.close());

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      dialogInput.value = btn.getAttribute("data-mult");
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = parseFloat(dialogInput.value);
    if (!isNaN(val) && val > 0) {
      currentMultiplier = val;
      renderIngredients(currentMultiplier);
      dialog.close();
    }
  });
})();
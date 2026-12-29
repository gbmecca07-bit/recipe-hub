(function () {
  const params = new URLSearchParams(window.location.search);
  const recipeId = params.get("id") || "chili-cabbage";
  const baseType = params.get("base") === "rice" ? "rice" : "potato";
  const recipe = typeof RECIPES !== "undefined" ? RECIPES[recipeId] : null;

  if (!recipe) {
    document.title = "Recipe Not Found | Kitchen & Meal Prep";
    const titleEl = document.getElementById("recipe-title");
    const summaryEl = document.getElementById("recipe-summary");
    const crumbTitle = document.getElementById("crumb-title");
    if (titleEl) titleEl.textContent = "Recipe not found";
    if (crumbTitle) crumbTitle.textContent = "Not Found";
    if (summaryEl) {
      summaryEl.innerHTML = `No entry for <code>${recipeId}</code> exists in <code>recipes-data.js</code>. <a href="lunch-potato.html" class="recipe-link">Back to Potato Lunch</a> or <a href="lunch-rice.html" class="recipe-link">Back to Rice Lunch</a>.`;
    }
    const switchPotato = document.getElementById("switch-potato");
    const switchRice = document.getElementById("switch-rice");
    if (switchPotato) switchPotato.style.display = "none";
    if (switchRice) switchRice.style.display = "none";
    return;
  }

  let currentMultiplier = 1;
  const isRice = baseType === "rice";
  const isLunch = !recipe.category || recipe.category === "lunch";

  document.getElementById("crumb-parent").textContent = isLunch ? (isRice ? "Lunch: Rice" : "Lunch: Potato") : (recipe.category || "Recipes");
  document.getElementById("crumb-parent").href = isLunch ? (isRice ? "lunch-rice.html" : "lunch-potato.html") : (recipe.category === "sides" ? "sides.html" : "dinner.html");

  const switchPotato = document.getElementById("switch-potato");
  const switchRice = document.getElementById("switch-rice");
  switchPotato.href = `recipe.html?id=${recipeId}&base=potato`;
  switchRice.href = `recipe.html?id=${recipeId}&base=rice`;
  if (!isLunch) {
    switchPotato.style.display = "none";
    switchRice.style.display = "none";
  } else if (isRice) {
    switchRice.classList.add("primary");
  } else {
    switchPotato.classList.add("primary");
  }

  const displayTitle = isLunch && isRice ? `${recipe.title} (Rice Bowl)` : recipe.title;
  document.title = `${displayTitle} | Kitchen & Meal Prep`;
  document.getElementById("crumb-title").textContent = displayTitle;
  document.getElementById("recipe-title").textContent = displayTitle;
  const summaryEl = document.getElementById("recipe-summary");
  summaryEl.textContent = recipe.summary;

  if (recipe.sourceUrl || recipe.author) {
    const banner = document.createElement("div");
    banner.className = "author-banner";
    const mods = [
      ...(recipe.added || []).map((a) => `<span class="mod-chip added">+ Added: ${a}</span>`),
      ...(recipe.removed || []).map((rem) => `<span class="mod-chip removed">− Removed: ${rem}</span>`)
    ].join("");
    banner.innerHTML = `Original recipe by <strong>${recipe.author || "Original Author"}</strong>${recipe.sourceUrl ? ` · <a href="${recipe.sourceUrl}" target="_blank" rel="noopener noreferrer">View original source ↗</a>` : ""}${mods ? `<div class="mod-badges">${mods}</div>` : ""}`;
    summaryEl.insertAdjacentElement("afterend", banner);
  }

  document.getElementById("your-portion-text").textContent = recipe.yourToppingText
    ? `${recipe.yourToppingText} + ${isRice ? "1/2 cup cooked rice" : "5–6 oz potato"}`
    : (recipe.yourPortion || "");
  document.getElementById("your-portion-macros").textContent = (isRice ? recipe.yourRiceMacros : recipe.yourPotatoMacros) || recipe.yourMacros || "";
  document.getElementById("his-portion-text").textContent = recipe.hisToppingText
    ? `${recipe.hisToppingText} + ${isRice ? "1 cup cooked rice" : "10–12 oz potato"}`
    : (recipe.hisPortion || "");
  document.getElementById("his-portion-macros").textContent = (isRice ? recipe.hisRiceMacros : recipe.hisPotatoMacros) || recipe.hisMacros || "";

  const ingredientListEl = document.getElementById("ingredient-list");
  const instructionListEl = document.getElementById("instruction-list");
  const servingsReadout = document.getElementById("servings-readout");
  const openBtn = document.getElementById("open-multiplier-dialog");
  const dialog = document.getElementById("multiplier-dialog");
  const form = document.getElementById("multiplier-form");
  const dialogInput = document.getElementById("dialog-multiplier-input");
  const cancelBtn = document.getElementById("cancel-multiplier-dialog");

  const storageKey = `recipe-checks-${recipeId}-${baseType}`;
  const savedChecks = JSON.parse(localStorage.getItem(storageKey) || "{}");

  function fmt(val) {
    return Number.isInteger(val) ? String(val) : String(Math.round(val * 100) / 100);
  }

  function renderIngredients(multiplier) {
    ingredientListEl.innerHTML = "";
    const baseItems = !isLunch ? [] : isRice
      ? [{ qty: 2.5, unit: "cups cooked", name: "rice (1/2 cup each for Your 5 Portions)" }, { qty: 5, unit: "cups cooked", name: "rice (1 cup each for His 5 Portions)" }]
      : [{ qty: 5, unit: "small/med (5–6 oz)", name: "potatoes (for Your Portions)" }, { qty: 5, unit: "large (10–12 oz)", name: "potatoes (for His Portions)" }];

    [...baseItems, ...(recipe.ingredients || [])].forEach((item, idx) => {
      const li = document.createElement("li");
      const checked = Boolean(savedChecks[idx]);
      if (checked) li.classList.add("checked");
      const qty = typeof item.qty === "number" ? fmt(item.qty * multiplier) : "—";
      const unit = item.unit ? `<strong>${item.unit}</strong> ` : "";
      li.innerHTML = `<label class="ingredient-check-label"><input type="checkbox" ${checked ? "checked" : ""} /><span class="qty-highlight">${qty}</span><span>${unit}${item.name}</span></label>`;
      li.querySelector("input").addEventListener("change", (e) => {
        savedChecks[idx] = e.target.checked;
        li.classList.toggle("checked", e.target.checked);
        localStorage.setItem(storageKey, JSON.stringify(savedChecks));
      });
      ingredientListEl.appendChild(li);
    });
    servingsReadout.innerHTML = `Batch: <strong>${fmt(multiplier)}×</strong> — <strong>${fmt(5 * multiplier)} servings for you</strong> + <strong>${fmt(5 * multiplier)} servings for him</strong>`;
    openBtn.textContent = `Edit Multiplier (${fmt(multiplier)}×)`;
  }

  const steps = isLunch
    ? [isRice ? "Cook 2.5 cups dry rice (yields ~7.5 cups cooked); divide 1/2 cup (yours) and 1 cup (his)." : "Bake 5 smaller (5–6 oz) and 5 larger (10–12 oz) potatoes at 400°F until fork-tender.", ...(recipe.instructions || [])]
    : (recipe.instructions || []);
  steps.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = s;
    instructionListEl.appendChild(li);
  });

  renderIngredients(currentMultiplier);

  openBtn.addEventListener("click", () => {
    dialogInput.value = currentMultiplier;
    dialog.showModal();
    dialogInput.select();
  });
  cancelBtn.addEventListener("click", () => dialog.close());
  document.querySelectorAll(".preset-btn").forEach((btn) => btn.addEventListener("click", () => { dialogInput.value = btn.getAttribute("data-mult"); }));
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

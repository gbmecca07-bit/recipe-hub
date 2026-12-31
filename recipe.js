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
    return;
  }

  let currentMultiplier = 1;
  let mode = params.get("mode") === "extender" ? "extender" : "standard";
  const isRice = baseType === "rice";
  const isLunch = !recipe.category || recipe.category === "lunch";

  const baseSource = (mode === "extender" && recipe.extenderIngredients && recipe.extenderIngredients.length)
    ? recipe.extenderIngredients
    : (recipe.ingredients || []);

  // Editable quantities per ingredient index
  let editedQtys = baseSource.map((i) => (typeof i.qty === "number" ? i.qty : 0));
  const baselineProteinQty = editedQtys[0] || 1;

  document.getElementById("crumb-parent").textContent = isLunch ? (isRice ? "Lunch: Rice" : "Lunch: Potato") : (recipe.category || "Recipes");
  document.getElementById("crumb-parent").href = isLunch ? (isRice ? "lunch-rice.html" : "lunch-potato.html") : (recipe.category === "sides" ? "sides.html" : "dinner.html");

  const switchPotato = document.getElementById("switch-potato");
  const switchRice = document.getElementById("switch-rice");
  switchPotato.href = `recipe.html?id=${recipeId}&base=potato&mode=${mode}`;
  switchRice.href = `recipe.html?id=${recipeId}&base=rice&mode=${mode}`;
  if (!isLunch) {
    switchPotato.style.display = "none";
    switchRice.style.display = "none";
  } else if (isRice) {
    switchRice.classList.add("primary");
  } else {
    switchPotato.classList.add("primary");
  }

  // Inject Standard vs Extender toggle bar if lunch has extenderIngredients
  const multiplierBar = document.querySelector(".multiplier-bar");
  let modeBanner = document.getElementById("extender-mode-bar");
  if (isLunch && recipe.extenderIngredients && !modeBanner && multiplierBar) {
    modeBanner = document.createElement("div");
    modeBanner.id = "extender-mode-bar";
    modeBanner.className = "base-switcher";
    modeBanner.style.marginBottom = "0.75rem";
    modeBanner.innerHTML = `
      <button type="button" id="btn-mode-standard" class="pill-btn ${mode === "standard" ? "primary" : ""}">Standard Batch</button>
      <button type="button" id="btn-mode-extender" class="pill-btn ${mode === "extender" ? "primary" : ""}">Budget Extender (50/50)</button>
      <span id="extender-note-text" class="tree-meta" style="align-self:center;"></span>
    `;
    multiplierBar.parentNode.insertBefore(modeBanner, multiplierBar);

    const setMode = (nextMode) => {
      mode = nextMode;
      const nextList = (mode === "extender" && recipe.extenderIngredients) ? recipe.extenderIngredients : (recipe.ingredients || []);
      editedQtys = nextList.map((i) => (typeof i.qty === "number" ? i.qty : 0));
      document.getElementById("btn-mode-standard").classList.toggle("primary", mode === "standard");
      document.getElementById("btn-mode-extender").classList.toggle("primary", mode === "extender");
      switchPotato.href = `recipe.html?id=${recipeId}&base=potato&mode=${mode}`;
      switchRice.href = `recipe.html?id=${recipeId}&base=rice&mode=${mode}`;
      renderAll();
    };
    document.getElementById("btn-mode-standard").addEventListener("click", () => setMode("standard"));
    document.getElementById("btn-mode-extender").addEventListener("click", () => setMode("extender"));
  }

  const displayTitle = (isLunch && isRice ? `${recipe.title} (Rice Bowl)` : recipe.title) + (mode === "extender" ? " · Extender" : "");
  document.title = `${displayTitle} | Kitchen & Meal Prep`;
  document.getElementById("crumb-title").textContent = displayTitle;
  document.getElementById("recipe-title").textContent = displayTitle;
  document.getElementById("recipe-summary").textContent = recipe.summary;

  const ingredientListEl = document.getElementById("ingredient-list");
  const instructionListEl = document.getElementById("instruction-list");
  const servingsReadout = document.getElementById("servings-readout");
  const openBtn = document.getElementById("open-multiplier-dialog");
  const dialog = document.getElementById("multiplier-dialog");
  const form = document.getElementById("multiplier-form");
  const dialogInput = document.getElementById("dialog-multiplier-input");
  const cancelBtn = document.getElementById("cancel-multiplier-dialog");

  function fmt(val) {
    return Number.isInteger(val) ? String(val) : String(Math.round(val * 100) / 100);
  }

  function computeDynamicMacros(items, qtys, mult) {
    let totalKcal = 0;
    let totalProtein = 0;
    items.forEach((item, idx) => {
      const q = (qtys[idx] ?? item.qty ?? 0) * mult;
      totalKcal += q * (item.kcalPerUnit || 0);
      totalProtein += q * (item.proteinPerUnit || 0);
    });
    // Base carb calories (potato vs rice)
    const baseCarbKcalYour = isRice ? 105 : 130;
    const baseCarbKcalHis = isRice ? 210 : 260;
    const totalBatchServings = 10 * mult;
    const perBowlKcal = totalKcal / Math.max(totalBatchServings, 1);
    const perBowlProtein = totalProtein / Math.max(totalBatchServings, 1);

    // Split slightly higher protein/kcal to his portion (~1.55x ratio)
    const yourKcal = Math.round(perBowlKcal * 0.72 + baseCarbKcalYour);
    const hisKcal = Math.round(perBowlKcal * 1.28 + baseCarbKcalHis);
    const yourProtein = Math.round(perBowlProtein * 0.72 + 4);
    const hisProtein = Math.round(perBowlProtein * 1.28 + 8);
    return { yourKcal, yourProtein, hisKcal, hisProtein };
  }

  function renderAll() {
    const activeItems = (mode === "extender" && recipe.extenderIngredients) ? recipe.extenderIngredients : (recipe.ingredients || []);
    if (editedQtys.length !== activeItems.length) {
      editedQtys = activeItems.map((i) => (typeof i.qty === "number" ? i.qty : 0));
    }
    const noteEl = document.getElementById("extender-note-text");
    if (noteEl) {
      noteEl.textContent = mode === "extender" ? (recipe.extenderNote || "") : (recipe.extenderSummary || "");
    }

    // Dynamic ratio from edited primary protein vs original
    const origFirst = activeItems[0] && typeof activeItems[0].qty === "number" && activeItems[0].qty > 0 ? activeItems[0].qty : 1;
    const editedFirst = editedQtys[0] ?? origFirst;
    const proteinRatio = editedFirst / origFirst;

    const yourBaseOz = isLunch ? (isRice ? 0.5 : 5.5) : 1;
    const hisBaseOz = isLunch ? (isRice ? 1.0 : 11.0) : 2;
    const yourMeatOz = Math.round(3.5 * proteinRatio * 10) / 10;
    const hisMeatOz = Math.round(7.5 * proteinRatio * 10) / 10;

    const macros = computeDynamicMacros(activeItems, editedQtys, currentMultiplier);
    document.getElementById("your-portion-text").textContent = isLunch
      ? `${yourMeatOz} oz protein/extender mix + ${isRice ? `${fmt(yourBaseOz)} cup rice` : `${fmt(yourBaseOz)}–6 oz potato`}`
      : (recipe.yourPortion || "");
    document.getElementById("your-portion-macros").textContent = activeItems.length && activeItems[0].kcalPerUnit
      ? `~${macros.yourKcal} kcal, ~${macros.yourProtein}g protein (live)`
      : (recipe.yourMacros || "");

    document.getElementById("his-portion-text").textContent = isLunch
      ? `${hisMeatOz} oz protein/extender mix + ${isRice ? `${fmt(hisBaseOz)} cup rice` : `${fmt(hisBaseOz)}–12 oz potato`}`
      : (recipe.hisPortion || "");
    document.getElementById("his-portion-macros").textContent = activeItems.length && activeItems[0].kcalPerUnit
      ? `~${macros.hisKcal} kcal, ~${macros.hisProtein}g protein (live)`
      : (recipe.hisMacros || "");

    ingredientListEl.innerHTML = "";
    const baseItems = !isLunch ? [] : isRice
      ? [
          { qty: 2.5, unit: "cups cooked", name: "rice (for Your 5 Portions)", editable: false },
          { qty: 5, unit: "cups cooked", name: "rice (for His 5 Portions)", editable: false }
        ]
      : [
          { qty: 5, unit: "small/med (5–6 oz)", name: "potatoes (for Your Portions)", editable: false },
          { qty: 5, unit: "large (10–12 oz)", name: "potatoes (for His Portions)", editable: false }
        ];

    baseItems.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="qty-highlight">${fmt(item.qty * currentMultiplier)}</span><span><strong>${item.unit}</strong> ${item.name}</span>`;
      ingredientListEl.appendChild(li);
    });

    activeItems.forEach((item, idx) => {
      const li = document.createElement("li");
      const currentVal = (editedQtys[idx] ?? item.qty ?? 0) * currentMultiplier;
      const unit = item.unit ? `<strong>${item.unit}</strong> ` : "";
      li.innerHTML = `
        <input type="number" step="any" min="0" class="qty-edit-input" data-idx="${idx}" value="${fmt(currentVal)}" style="width:74px;padding:0.25rem 0.4rem;border-radius:6px;border:1px solid var(--border);background:var(--surface-1);color:var(--secondary);font-weight:700;" />
        <span>${unit}${item.name}</span>
      `;
      li.querySelector("input").addEventListener("input", (e) => {
        const parsed = parseFloat(e.target.value);
        if (!isNaN(parsed) && parsed >= 0) {
          editedQtys[idx] = parsed / currentMultiplier;
          renderAll();
        }
      });
      ingredientListEl.appendChild(li);
    });

    servingsReadout.innerHTML = `Batch: <strong>${fmt(currentMultiplier)}×</strong> (${mode === "extender" ? "Extender" : "Standard"}) — <strong>${fmt(5 * currentMultiplier)} servings for you</strong> + <strong>${fmt(5 * currentMultiplier)} servings for him</strong>`;
    openBtn.textContent = `Edit Multiplier (${fmt(currentMultiplier)}×)`;
  }

  instructionListEl.innerHTML = "";
  const steps = isLunch
    ? [isRice ? "Cook 2.5 cups dry rice (yields ~7.5 cups cooked); divide 1/2 cup (yours) and 1 cup (his)." : "Bake 5 smaller (5–6 oz) and 5 larger (10–12 oz) potatoes at 400°F until fork-tender.", ...(recipe.instructions || [])]
    : (recipe.instructions || []);
  steps.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = s;
    instructionListEl.appendChild(li);
  });

  renderAll();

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
      renderAll();
      dialog.close();
    }
  });
})();

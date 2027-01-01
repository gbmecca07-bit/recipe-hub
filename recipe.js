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

  const getActiveItems = () =>
    (mode === "extender" && recipe.extenderIngredients && recipe.extenderIngredients.length)
      ? recipe.extenderIngredients
      : (recipe.ingredients || []);

  // Editable quantities per ingredient index (base 1x values)
  let editedQtys = getActiveItems().map((i) => (typeof i.qty === "number" ? i.qty : 0));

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
      const nextList = getActiveItems();
      editedQtys = nextList.map((i) => (typeof i.qty === "number" ? i.qty : 0));
      document.getElementById("btn-mode-standard").classList.toggle("primary", mode === "standard");
      document.getElementById("btn-mode-extender").classList.toggle("primary", mode === "extender");
      switchPotato.href = `recipe.html?id=${recipeId}&base=potato&mode=${mode}`;
      switchRice.href = `recipe.html?id=${recipeId}&base=rice&mode=${mode}`;
      renderIngredientList();
      updatePortionsAndMacros();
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
    if (Math.abs(val) < 0.005) return "0";
    return Number.isInteger(val) ? String(val) : String(Math.round(val * 100) / 100);
  }

  function isHisOnly(item) {
    return /\(for\s+his/i.test(item.name || "");
  }

  function isYourOnly(item) {
    return /\(for\s+your/i.test(item.name || "");
  }

  function cleanShortName(name) {
    return (name || "")
      .replace(/\s*\(for\s+his[^)]*\)/gi, "")
      .replace(/\s*\(for\s+your[^)]*\)/gi, "")
      .replace(/\s*\(extender[^)]*\)/gi, "")
      .replace(/\s*\(with juices\)/gi, "")
      .replace(/\s*\(1 cup per bowl\)/gi, "")
      .replace(/\s*\(~[^)]*\)/g, "")
      .trim();
  }

  function formatPerServingAmount(rawQty, unit) {
    const u = (unit || "").toLowerCase();
    // Convert lbs -> oz per serving for meal-prep scale precision
    if (u === "lb" || u === "lbs") {
      return `${fmt(rawQty * 16)} oz`;
    }
    if (u === "cups" && rawQty < 0.25) {
      return `${fmt(rawQty * 16)} tbsp`;
    }
    if (u === "cups" && rawQty === 1) {
      return `1 cup`;
    }
    if (u === "cans (15 oz)" || u === "can (15 oz)") {
      return `${fmt(rawQty)} can (${fmt(rawQty * 15)} oz)`;
    }
    if (u === "cans (14.5 oz)" || u === "can (14.5 oz)") {
      return `${fmt(rawQty)} can (${fmt(rawQty * 14.5)} oz)`;
    }
    if (u === "slices" && rawQty === 1) return "1 slice";
    if (u === "large" && rawQty === 1) return "1 large";
    return unit ? `${fmt(rawQty)} ${unit}` : fmt(rawQty);
  }

  // Recipes where ingredients are cooked/mixed together and cannot be weighed separately per serving.
  // Live macros are still computed from every individual ingredient's exact quantity.
  const COMBINED_MIX_RULES = {
    "chili-cabbage": {
      label: "chili",
      yourAmt: "1/2 cup",
      hisAmt: "1 cup",
      match: /ground turkey or beef|kidney beans|black beans|diced tomatoes|brown lentils/i
    },
    "buffalo-chicken": {
      label: () => (mode === "extender" ? "buffalo chicken & bean mix" : "buffalo chicken"),
      yourAmt: () => (mode === "extender" ? "1/2 cup" : "3.5 oz"),
      hisAmt: () => (mode === "extender" ? "1 cup" : "8 oz"),
      match: /chicken breast|buffalo hot sauce|cannellini/i
    },
    "black-beans-spinach": {
      label: "bean & spinach mix",
      yourAmt: "1/2 cup",
      hisAmt: "1 cup",
      match: /black beans|fresh spinach|brown lentils/i
    },
    "shepherds-pie": {
      label: "turkey & veggie mix",
      yourAmt: "3 oz",
      hisAmt: "7 oz",
      match: /ground turkey|yellow onions|tomato paste|worcestershire|broth|frozen peas|diced carrots|corn or green beans|green lentils/i
    },
    "spicy-tuna-melt": {
      label: "spicy tuna salad",
      yourAmt: "1/2 cup",
      hisAmt: "1 cup",
      match: /chunk light tuna|greek yogurt|dill pickles|celery/i
    },
    "lentil-turkey-sloppy-joe": {
      label: "sloppy joe mix",
      yourAmt: "1/2 cup",
      hisAmt: "1.5 cups",
      match: /ground turkey|lentils|tomato sauce|bell peppers/i
    },
    "cottage-cheese-spinach-artichoke": {
      label: "spinach & artichoke mix",
      yourAmt: "1/2 cup",
      hisAmt: "1 cup",
      match: /cottage cheese|spinach|artichoke|white beans/i
    }
  };

  function computeDynamicMacrosAndPortions(items, qtys, mult) {
    const yourServings = 5 * mult;
    const hisServings = 5 * mult;
    const totalServings = 10 * mult;

    let yourKcal = isRice ? 105 : 130;
    let hisKcal = isRice ? 210 : 260;
    let yourProteinG = 4;
    let hisProteinG = 8;

    const yourParts = [{ amt: isRice ? "0.5 cup" : "5.5–6 oz", label: isRice ? "rice" : "potato" }];
    const hisParts = [{ amt: isRice ? "1 cup" : "11–12 oz", label: isRice ? "rice" : "potato" }];

    const mixRule = COMBINED_MIX_RULES[recipeId] || null;
    let mixAddedYour = false;
    let mixAddedHis = false;

    items.forEach((item, idx) => {
      const baseQty = typeof qtys[idx] === "number" ? qtys[idx] : (item.qty || 0);
      const batchQty = baseQty * mult;
      if (batchQty <= 0) return;

      const hisOnly = isHisOnly(item);
      const yourOnly = isYourOnly(item);
      const role = (item.role || "").toLowerCase();

      // Determine exact per-serving share
      let yQty = 0;
      let hQty = 0;
      if (hisOnly) {
        yQty = 0;
        hQty = batchQty / Math.max(hisServings, 0.0001);
      } else if (yourOnly) {
        yQty = batchQty / Math.max(yourServings, 0.0001);
        hQty = 0;
      } else if (role === "veg") {
        // Equal veggie portion per bowl/potato unless marked for His
        yQty = batchQty / Math.max(totalServings, 0.0001);
        hQty = batchQty / Math.max(totalServings, 0.0001);
      } else {
        // Shared protein / extender / dairy / sauce split (~36% yours, ~64% his)
        const perBowlAvg = batchQty / Math.max(totalServings, 0.0001);
        yQty = perBowlAvg * 0.72;
        hQty = perBowlAvg * 1.28;
      }

      // Accumulate live macros from exact per-serving share
      const kcalPerUnit = item.kcalPerUnit || 0;
      const protPerUnit = item.proteinPerUnit || 0;
      yourKcal += yQty * kcalPerUnit;
      hisKcal += hQty * kcalPerUnit;
      yourProteinG += yQty * protPerUnit;
      hisProteinG += hQty * protPerUnit;

      // Skip seasonings/oils from the portion summary line to keep it readable
      if (role === "seasoning" || role === "fat") return;

      // Collapse ingredients that are mixed together while cooking into one measurable amount
      if (mixRule && !hisOnly && !yourOnly && mixRule.match.test(item.name || "")) {
        const mixLabel = typeof mixRule.label === "function" ? mixRule.label() : mixRule.label;
        const mixYourAmt = typeof mixRule.yourAmt === "function" ? mixRule.yourAmt() : mixRule.yourAmt;
        const mixHisAmt = typeof mixRule.hisAmt === "function" ? mixRule.hisAmt() : mixRule.hisAmt;
        if (!mixAddedYour && yQty > 0) {
          yourParts.push({ amt: mixYourAmt, label: mixLabel });
          mixAddedYour = true;
        }
        if (!mixAddedHis && hQty > 0) {
          hisParts.push({ amt: mixHisAmt, label: mixLabel });
          mixAddedHis = true;
        }
        return;
      }

      const label = cleanShortName(item.name);
      if (yQty > 0) {
        yourParts.push({ amt: formatPerServingAmount(yQty, item.unit), label });
      }
      if (hQty > 0) {
        hisParts.push({ amt: formatPerServingAmount(hQty, item.unit), label });
      }
    });

    return {
      yourKcal: Math.round(yourKcal),
      yourProtein: Math.round(yourProteinG),
      hisKcal: Math.round(hisKcal),
      hisProtein: Math.round(hisProteinG),
      yourParts,
      hisParts
    };
  }

  function updatePortionsAndMacros() {
    const activeItems = getActiveItems();
    if (editedQtys.length !== activeItems.length) {
      editedQtys = activeItems.map((i) => (typeof i.qty === "number" ? i.qty : 0));
    }
    const noteEl = document.getElementById("extender-note-text");
    if (noteEl) {
      noteEl.textContent = mode === "extender" ? (recipe.extenderNote || "") : (recipe.extenderSummary || "");
    }

    function renderPortionList(elId, parts) {
      const el = document.getElementById(elId);
      if (!el) return;
      el.innerHTML = `<ul class="portion-list">${parts
        .map((p) => `<li><span class="portion-amt">${p.amt}</span><span class="portion-label">${p.label}</span></li>`)
        .join("")}</ul>`;
    }

    if (isLunch) {
      const m = computeDynamicMacrosAndPortions(activeItems, editedQtys, currentMultiplier);
      renderPortionList("your-portion-text", m.yourParts);
      document.getElementById("your-portion-macros").textContent = `~${m.yourKcal} kcal, ~${m.yourProtein}g protein (live)`;
      renderPortionList("his-portion-text", m.hisParts);
      document.getElementById("his-portion-macros").textContent = `~${m.hisKcal} kcal, ~${m.hisProtein}g protein (live)`;
    } else {
      document.getElementById("your-portion-text").textContent = recipe.yourPortion || "";
      document.getElementById("your-portion-macros").textContent = recipe.yourMacros || "";
      document.getElementById("his-portion-text").textContent = recipe.hisPortion || "";
      document.getElementById("his-portion-macros").textContent = recipe.hisMacros || "";
    }

    servingsReadout.innerHTML = `Batch: <strong>${fmt(currentMultiplier)}×</strong> (${mode === "extender" ? "Extender" : "Standard"}) — <strong>${fmt(5 * currentMultiplier)} servings for you</strong> + <strong>${fmt(5 * currentMultiplier)} servings for him</strong>`;
    openBtn.textContent = `Edit Multiplier (${fmt(currentMultiplier)}×)`;
  }

  function renderIngredientList() {
    const activeItems = getActiveItems();
    if (editedQtys.length !== activeItems.length) {
      editedQtys = activeItems.map((i) => (typeof i.qty === "number" ? i.qty : 0));
    }

    ingredientListEl.innerHTML = "";
    const baseItems = !isLunch ? [] : isRice
      ? [
          { qty: 2.5, unit: "cups cooked", name: "rice (for Your 5 Portions)" },
          { qty: 5, unit: "cups cooked", name: "rice (for His 5 Portions)" }
        ]
      : [
          { qty: 5, unit: "small/med (5–6 oz)", name: "potatoes (for Your Portions)" },
          { qty: 5, unit: "large (10–12 oz)", name: "potatoes (for His Portions)" }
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
        editedQtys[idx] = !isNaN(parsed) && parsed >= 0 ? parsed / currentMultiplier : 0;
        updatePortionsAndMacros();
      });
      ingredientListEl.appendChild(li);
    });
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

  renderIngredientList();
  updatePortionsAndMacros();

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
      renderIngredientList();
      updatePortionsAndMacros();
      dialog.close();
    }
  });
})();

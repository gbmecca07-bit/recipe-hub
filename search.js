(function () {
  const input = document.getElementById("global-search-input");
  const resultsEl = document.getElementById("global-search-results");
  if (!input || !resultsEl || typeof RECIPES === "undefined") return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    resultsEl.innerHTML = "";
    if (!q) return;
    const matches = Object.entries(RECIPES).filter(([, r]) => [r.title, r.summary, r.category, r.protein, r.cuisine, r.author, ...(r.added || []), ...(r.removed || []), ...(r.ingredients || []).map((i) => i.name)].filter(Boolean).join(" ").toLowerCase().includes(q));
    if (!matches.length) {
      resultsEl.innerHTML = '<p style="color: var(--text-secondary);">No recipes matched your search.</p>';
      return;
    }
    matches.forEach(([id, r]) => {
      const card = document.createElement("a");
      const baseParam = r.category === "dinner" || r.sourceUrl ? "" : "&base=potato";
      card.href = `recipe.html?id=${id}${baseParam}`;
      card.className = "search-result-card";
      card.innerHTML = `<h3>${r.title}</h3><p>${r.category || "Lunch"}${r.protein ? ` · ${r.protein}` : ""}${r.cuisine ? ` · ${r.cuisine}` : ""}</p>`;
      resultsEl.appendChild(card);
    });
  });
})();

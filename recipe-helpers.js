// Drop-in helper functions for recipe.js to keep "(for His Portion)" / "(for Your Portion)"
// badges clean alongside store-buying notes like "(~2–2.5 large peppers)"

function extractPortionBadge(name) {
  const m = name.match(/\((for (?:His|Your) Portions?)\)/i);
  return m ? m[1] : null;
}

function cleanShortName(name) {
  return name
    .replace(/\s*\(for (?:His|Your) Portions?\)/i, "")
    .replace(/\s*\(extender(?: volume| protein)?\)/i, "")
    .trim();
}

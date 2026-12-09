# Copilot Instructions for Kitchen & Meal Prep (`recipe-hub`)

## Project Overview
Static HTML/CSS/JS meal-prep recipe site hosted on GitHub Pages. No build tools or frameworks are used—all pages rely on relative links and shared assets.

## Design System & Dark Mode Palette
- Always use `styles.css` CSS variables; do not hardcode light backgrounds or inline colors.
- **Dark Mode Palette:**
  - `--bg: #111513` (page background)
  - `--surface: #191f1c` (cards, navbar, table wrapper)
  - `--surface-hover: #212925` (table row hover & subtle highlights)
  - `--text: #edf2ef` (primary text)
  - `--muted: #9aa8a0` (secondary text, breadcrumbs, descriptions)
  - `--accent: #52b788` (sage/emerald primary accent)
  - `--accent-soft: rgba(82, 183, 136, 0.14)` (badges, active nav pills, table headers)
  - `--border: #2b3530` (1px subtle dividers)

## Navigation Structure
Every HTML page must share the exact top navigation bar:
- **Brand:** `Kitchen & Meal Prep` (`index.html`)
- **Tabs:**
  1. `Breakfast` (`index.html#breakfast`)
  2. `Lunch ▾` (`index.html#lunch`) with dropdown item `Potato` (`lunch-potato.html`)
  3. `Dinner` (`index.html#dinner`)
  4. `Dessert` (`index.html#dessert`)
  5. `Snacks` (`index.html#snacks`)

## Recipe & Portion Conventions
- **Dual-Portion Standard:** Every recipe displays two macro tiers:
  - **Your Portion:** Based on a **5–6 oz** baked potato (~310–415 kcal).
  - **His Portion:** Based on a **10–12 oz** baked potato (~680–1,005 kcal, high protein).
- **Batch Multiplier Standard (`recipe.html` + `recipes-data.js`):**
  - Base recipe quantities (`baseQty`) in `recipes-data.js` must always represent **1 full batch = 5 servings for Your Portion + 5 servings for His Portion** (10 total servings).
  - When `multiplier` input changes (e.g., `0.5` for 2.5+2.5 servings, `1` for 5+5 servings, `2` for 10+10 servings), `recipe.js` dynamically scales every `[data-base-qty]` element and updates the serving count display.
  - Non-scalable items (such as "to taste" spices) set `scalable: false` in `recipes-data.js`.

## Adding New Recipes
1. Add the new recipe row to `lunch-potato.html` linking the recipe title to `recipe.html?id=<slug>`.
2. Add the matching `<slug>` object to `RECIPES` in `recipes-data.js` with `title`, `category`, `prepTime`, `cookTime`, `yourMacros`, `hisMacros`, `ingredients` (calculated for 5 of Your Portions + 5 of His Portions), and step-by-step `instructions`.
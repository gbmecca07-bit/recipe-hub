# Copilot Instructions for Kitchen & Meal Prep (`recipe-hub`)

## Project Overview
Static HTML/CSS/JS meal-prep recipe site hosted on GitHub Pages. No build tools or frameworks—use relative links and shared assets.

## Design System (Material Design 2 Dark Theme)
- Use `styles.css` CSS variables only; never hardcode terminal-style green/black or light backgrounds.
- **Surfaces:** `--bg: #121212`, `--surface-1: #1e1b1c`, `--surface-2: #242122`, `--surface-3: #2d292a`.
- **Accents:** `--primary: #f48fb1` (soft rose/pink), `--secondary: #03dac6` (teal).
- **Buttons:** Rounded pill buttons (`.pill-btn`, `.pill-btn.primary`).

## Navigation Structure
Every HTML page shares the exact top navigation bar:
- **Brand:** `Kitchen & Meal Prep` (`index.html`)
- **Tabs:**
  1. `Breakfast` (`index.html#breakfast`)
  2. `Lunch ▾` (`lunch-potato.html`) -> dropdown items: `Potato` (`lunch-potato.html`), `Rice` (`lunch-rice.html`)
  3. `Dinner` (`dinner.html`)
  4. `Sides` (`sides.html`)
  5. `Dessert` (`index.html#dessert`)
  6. `Snacks` (`index.html#snacks`)
  7. `Saved Links` (`saved-links.html`)

## Recipe & Data Rules
- **Individual Spices Required:** Never combine multiple spices or seasonings onto a single line item. Always list each spice, herb, and seasoning separately with its own exact numeric `qty` and `unit` in `recipes-data.js`.
- **Dual-Portion Calorie-Deficit Standard:**
  - **Potato Base (`?base=potato`):** 5-6 oz potato (Your Portion) / 10-12 oz potato (His Portion).
  - **Rice Base (`?base=rice`):** 1/2 cup cooked rice (Your Portion) / 1 cup cooked rice (His Portion).
- **Multiplier Dialog Standard:** `recipe.html` scales from `1x` (5 servings for you + 5 servings for him) via a native `<dialog>` modal (`#multiplier-dialog`) opened by `#open-multiplier-dialog`.

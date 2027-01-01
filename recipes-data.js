const RECIPES = {
  "chili-cabbage": {
    category: "lunch",
    title: 'Chili & Cabbage "Loaded"',
    summary: "Hearty lean beef or turkey chili with kidney beans, black beans, and fire-roasted diced tomatoes, paired with crisp shredded cabbage, reduced-fat Mexican cheese, and cool Greek yogurt.",
    yourToppingText: "1/2 cup chili + 1 cup shredded cabbage + 2 tbsp reduced-fat Mexican cheese + 2 tbsp plain Greek yogurt",
    yourPotatoMacros: "~370–400 kcal, ~30g protein",
    yourRiceMacros: "~345–375 kcal, ~29g protein",
    hisToppingText: "1 cup chili + 6 oz diced chicken/beef + 1 cup diced bell peppers & zucchini + 1/4 cup reduced-fat Mexican cheese + 1/4 cup plain Greek yogurt",
    hisPotatoMacros: "~1,005 kcal, ~75g protein",
    hisRiceMacros: "~950 kcal, ~73g protein",
    baseYourProteinG: 30,
    baseHisProteinG: 75,
    extenderSummary: "Budget 50/50 extender: swaps half of the ground meat and extra chicken boost for cooked brown lentils and extra shredded cabbage.",
    extenderNote: "Extender adds 3 cups cooked lentils & extra cabbage alongside the beans and tomatoes.",
    ingredients: [
      { qty: 2, unit: "lbs", name: "93/7 lean ground turkey or beef", kcalPerUnit: 680, proteinPerUnit: 92, role: "protein" },
      { qty: 30, unit: "oz", name: "boneless skinless chicken breast (for His Portion)", kcalPerUnit: 46.8, proteinPerUnit: 8.8, role: "protein" },
      { qty: 2, unit: "cans (15 oz)", name: "dark red kidney beans, drained & rinsed (2 × 15-oz cans)", kcalPerUnit: 330, proteinPerUnit: 21, role: "protein" },
      { qty: 1, unit: "can (15 oz)", name: "black beans, drained & rinsed (1 × 15-oz can)", kcalPerUnit: 330, proteinPerUnit: 21, role: "protein" },
      { qty: 1, unit: "can (14.5 oz)", name: "fire-roasted diced tomatoes with juices (1 × 14.5-oz can)", kcalPerUnit: 90, proteinPerUnit: 3, role: "veg" },
      { qty: 5, unit: "cups", name: "shredded green cabbage (~1/2 large head) (for Your Portion)", kcalPerUnit: 22, proteinPerUnit: 1.1, role: "veg" },
      { qty: 2.5, unit: "cups", name: "diced bell peppers (~2–2.5 large peppers) (for His Portion)", kcalPerUnit: 24, proteinPerUnit: 1.0, role: "veg" },
      { qty: 2.5, unit: "cups", name: "diced zucchini (~2 medium zucchini) (for His Portion)", kcalPerUnit: 21, proteinPerUnit: 1.5, role: "veg" },
      { qty: 1.875, unit: "cups", name: "reduced-fat Mexican blend shredded cheese (~1 × 8-oz bag)", kcalPerUnit: 320, proteinPerUnit: 28, role: "dairy" },
      { qty: 1.875, unit: "cups", name: "plain nonfat Greek yogurt (~16-oz tub)", kcalPerUnit: 130, proteinPerUnit: 23, role: "dairy" },
      { qty: 1.5, unit: "tbsp", name: "chili powder", kcalPerUnit: 12, proteinPerUnit: 0.6, role: "seasoning" },
      { qty: 2, unit: "tsp", name: "ground cumin", kcalPerUnit: 5, proteinPerUnit: 0.3, role: "seasoning" },
      { qty: 1.5, unit: "tsp", name: "garlic powder", kcalPerUnit: 5, proteinPerUnit: 0.2, role: "seasoning" },
      { qty: 1, unit: "tsp", name: "smoked paprika", kcalPerUnit: 4, proteinPerUnit: 0.2, role: "seasoning" },
      { qty: 1, unit: "tsp", name: "kosher salt", kcalPerUnit: 0, proteinPerUnit: 0, role: "seasoning" },
      { qty: 0.5, unit: "tsp", name: "black pepper", kcalPerUnit: 2, proteinPerUnit: 0.1, role: "seasoning" }
    ],
    extenderIngredients: [
      { qty: 1, unit: "lb", name: "93/7 lean ground turkey or beef", kcalPerUnit: 680, proteinPerUnit: 92, role: "protein" },
      { qty: 15, unit: "oz", name: "boneless skinless chicken breast (for His Portion)", kcalPerUnit: 46.8, proteinPerUnit: 8.8, role: "protein" },
      { qty: 3, unit: "cups", name: "cooked brown lentils (extender)", kcalPerUnit: 230, proteinPerUnit: 18, role: "extender" },
      { qty: 2, unit: "cans (15 oz)", name: "dark red kidney beans, drained & rinsed (2 × 15-oz cans)", kcalPerUnit: 330, proteinPerUnit: 21, role: "protein" },
      { qty: 1, unit: "can (15 oz)", name: "black beans, drained & rinsed (1 × 15-oz can)", kcalPerUnit: 330, proteinPerUnit: 21, role: "protein" },
      { qty: 1, unit: "can (14.5 oz)", name: "fire-roasted diced tomatoes with juices (1 × 14.5-oz can)", kcalPerUnit: 90, proteinPerUnit: 3, role: "veg" },
      { qty: 6.25, unit: "cups", name: "shredded green cabbage (~1/2 large head) (for Your Portion)", kcalPerUnit: 22, proteinPerUnit: 1.1, role: "extender" },
      { qty: 3.125, unit: "cups", name: "diced bell peppers (~2–2.5 large peppers) (for His Portion)", kcalPerUnit: 24, proteinPerUnit: 1.0, role: "extender" },
      { qty: 3.125, unit: "cups", name: "diced zucchini (~2 medium zucchini) (for His Portion)", kcalPerUnit: 21, proteinPerUnit: 1.5, role: "extender" },
      { qty: 1.875, unit: "cups", name: "reduced-fat Mexican blend shredded cheese (~1 × 8-oz bag)", kcalPerUnit: 320, proteinPerUnit: 28, role: "dairy" },
      { qty: 1.875, unit: "cups", name: "plain nonfat Greek yogurt (~16-oz tub)", kcalPerUnit: 130, proteinPerUnit: 23, role: "dairy" }
    ],
    instructions: [
      "Brown ground meat with chili powder, cumin, garlic powder, smoked paprika, salt, and pepper; drain excess fat.",
      "Stir in kidney beans, black beans, and fire-roasted diced tomatoes (plus cooked lentils in Extender mode) and simmer 20–25 minutes.",
      "Portion into 10 containers over your potato or rice base; top yours with shredded cabbage and his with diced bell peppers and zucchini. Keep cheese and Greek yogurt separate until serving."
    ]
  },
  "buffalo-chicken": {
    category: "lunch",
    title: "Buffalo Chicken & Broccoli",
    summary: "Shredded buffalo chicken breast with steamed broccoli, Greek yogurt ranch, and reduced-fat cheese.",
    yourToppingText: "3.5 oz buffalo chicken + 1 cup broccoli + 2 tbsp ranch",
    yourPotatoMacros: "~385–415 kcal, ~35g protein",
    yourRiceMacros: "~360–390 kcal, ~34g protein",
    hisToppingText: "8 oz buffalo chicken + 1.5 cups broccoli + 1/3 cup ranch + 1/4 cup cheese",
    hisPotatoMacros: "~865 kcal, ~80g protein",
    hisRiceMacros: "~810 kcal, ~78g protein",
    baseYourProteinG: 35,
    baseHisProteinG: 80,
    extenderSummary: "Budget extender: pairs shredded chicken with white/cannellini beans and extra broccoli crowns.",
    extenderNote: "Extender replaces ~25% of chicken weight with rinsed white beans for lower cost per bowl.",
    ingredients: [
      { qty: 5.75, unit: "lbs", name: "boneless skinless chicken breast", kcalPerUnit: 748, proteinPerUnit: 141, role: "protein" },
      { qty: 12.5, unit: "cups", name: "broccoli florets (~4–5 lbs crowns / ~3–4 large crowns)", kcalPerUnit: 31, proteinPerUnit: 2.6, role: "veg" },
      { qty: 0.75, unit: "cup", name: "buffalo hot sauce", kcalPerUnit: 45, proteinPerUnit: 0, role: "sauce" },
      { qty: 2.5, unit: "cups", name: "Greek yogurt ranch dressing", kcalPerUnit: 140, proteinPerUnit: 10, role: "sauce" },
      { qty: 1.25, unit: "cups", name: "reduced-fat shredded cheddar (for His Portion)", kcalPerUnit: 320, proteinPerUnit: 28, role: "dairy" }
    ],
    extenderIngredients: [
      { qty: 4.25, unit: "lbs", name: "boneless skinless chicken breast", kcalPerUnit: 748, proteinPerUnit: 141, role: "protein" },
      { qty: 4, unit: "cups", name: "rinsed cannellini beans (~2.5 × 15-oz cans) (extender)", kcalPerUnit: 220, proteinPerUnit: 15, role: "extender" },
      { qty: 15, unit: "cups", name: "broccoli florets (extender volume)", kcalPerUnit: 31, proteinPerUnit: 2.6, role: "veg" },
      { qty: 0.75, unit: "cup", name: "buffalo hot sauce", kcalPerUnit: 45, proteinPerUnit: 0, role: "sauce" },
      { qty: 2.5, unit: "cups", name: "Greek yogurt ranch dressing", kcalPerUnit: 140, proteinPerUnit: 10, role: "sauce" }
    ],
    instructions: [
      "Cook and shred chicken breast, then toss with buffalo hot sauce.",
      "Steam broccoli until tender-crisp and pack separately from ranch and cheese."
    ]
  },
  "black-beans-spinach": {
    category: "lunch",
    title: "Savory Black Beans & Spinach",
    summary: "Cumin-lime black beans with wilted spinach, salsa, and Greek yogurt (boosted with chicken and cheese for him).",
    yourToppingText: "1/2 cup bean & spinach mix + 1/4 cup salsa + 2 tbsp Greek yogurt",
    yourPotatoMacros: "~330–360 kcal, ~18g protein",
    yourRiceMacros: "~305–335 kcal, ~17g protein",
    hisToppingText: "1 cup bean & spinach mix + 6 oz chicken + 1/4 cup salsa + 1/4 cup Greek yogurt + 1/4 cup cheese",
    hisPotatoMacros: "~750–800 kcal, ~55g protein",
    hisRiceMacros: "~700–750 kcal, ~53g protein",
    baseYourProteinG: 18,
    baseHisProteinG: 55,
    extenderSummary: "Budget extender: increases black beans slightly and adds cooked brown lentils to cut per-serving cost.",
    extenderNote: "Extender adds 2 cups cooked lentils to boost fiber and lower meat reliance.",
    ingredients: [
      { qty: 7.5, unit: "cups", name: "black beans, rinsed (~5 15-oz cans)", kcalPerUnit: 227, proteinPerUnit: 15, role: "protein" },
      { qty: 10, unit: "cups", name: "fresh spinach (~1 × 10-oz clamshell/bag)", kcalPerUnit: 7, proteinPerUnit: 0.9, role: "veg" },
      { qty: 30, unit: "oz", name: "cooked diced chicken breast (for His Portion)", kcalPerUnit: 46.8, proteinPerUnit: 8.8, role: "protein" },
      { qty: 2.5, unit: "cups", name: "salsa (~1 × 24-oz jar)", kcalPerUnit: 70, proteinPerUnit: 2, role: "sauce" },
      { qty: 2, unit: "cups", name: "plain nonfat Greek yogurt (~16-oz tub)", kcalPerUnit: 130, proteinPerUnit: 23, role: "dairy" },
      { qty: 1.25, unit: "cups", name: "reduced-fat shredded cheese (for His Portion)", kcalPerUnit: 320, proteinPerUnit: 28, role: "dairy" },
      { qty: 2, unit: "tsp", name: "ground cumin", kcalPerUnit: 5, proteinPerUnit: 0.3, role: "seasoning" },
      { qty: 3, unit: "tbsp", name: "fresh lime juice", kcalPerUnit: 4, proteinPerUnit: 0.1, role: "seasoning" }
    ],
    extenderIngredients: [
      { qty: 9, unit: "cups", name: "black beans, rinsed (extender)", kcalPerUnit: 227, proteinPerUnit: 15, role: "extender" },
      { qty: 2, unit: "cups", name: "cooked brown lentils (extender)", kcalPerUnit: 230, proteinPerUnit: 18, role: "extender" },
      { qty: 18, unit: "oz", name: "cooked diced chicken breast (for His Portion)", kcalPerUnit: 46.8, proteinPerUnit: 8.8, role: "protein" },
      { qty: 10, unit: "cups", name: "fresh spinach (~1 × 10-oz clamshell/bag)", kcalPerUnit: 7, proteinPerUnit: 0.9, role: "veg" }
    ],
    instructions: [
      "Warm black beans with cumin, garlic, and lime juice; fold in spinach until wilted.",
      "Assemble bowls with salsa, Greek yogurt, and chicken/cheese for his servings."
    ]
  },
  "shepherds-pie": {
    category: "lunch",
    title: "Shepherd's Pie",
    summary: "Lean ground turkey simmered with aromatics, Worcestershire, broth, tomato paste, and mixed vegetables.",
    yourToppingText: "3 oz turkey mix + 1 tbsp light gravy/cheddar",
    yourPotatoMacros: "~340–370 kcal, ~30g protein",
    yourRiceMacros: "~315–345 kcal, ~29g protein",
    hisToppingText: "7 oz turkey mix + 2 tbsp light gravy/cheddar",
    hisPotatoMacros: "~720–780 kcal, ~55g protein",
    hisRiceMacros: "~670–730 kcal, ~53g protein",
    baseYourProteinG: 30,
    baseHisProteinG: 55,
    extenderSummary: "Budget extender: 50/50 ground turkey + green lentils with extra frozen peas and carrots.",
    extenderNote: "Extender cuts turkey from 5 lbs to 2.5 lbs and adds 3 cups cooked lentils.",
    ingredients: [
      { qty: 5, unit: "lbs", name: "93/7 lean ground turkey", kcalPerUnit: 680, proteinPerUnit: 92, role: "protein" },
      { qty: 2, unit: "medium", name: "yellow onions, diced", kcalPerUnit: 44, proteinPerUnit: 1.2, role: "veg" },
      { qty: 3, unit: "tbsp", name: "tomato paste", kcalPerUnit: 40, proteinPerUnit: 2, role: "sauce" },
      { qty: 2, unit: "tbsp", name: "Worcestershire sauce", kcalPerUnit: 24, proteinPerUnit: 0, role: "sauce" },
      { qty: 2, unit: "cups", name: "low-sodium beef or chicken broth", kcalPerUnit: 20, proteinPerUnit: 2, role: "sauce" },
      { qty: 2.5, unit: "cups", name: "frozen peas (~1 × 12-oz bag)", kcalPerUnit: 118, proteinPerUnit: 8, role: "veg" },
      { qty: 1.5, unit: "cups", name: "diced carrots (~3–4 large carrots)", kcalPerUnit: 52, proteinPerUnit: 1.2, role: "veg" },
      { qty: 1, unit: "cup", name: "green beans (~1/3 lb fresh or 1 small can)", kcalPerUnit: 44, proteinPerUnit: 2, role: "veg" }
    ],
    extenderIngredients: [
      { qty: 2.5, unit: "lbs", name: "93/7 lean ground turkey", kcalPerUnit: 680, proteinPerUnit: 92, role: "protein" },
      { qty: 3, unit: "cups", name: "cooked green lentils (extender)", kcalPerUnit: 230, proteinPerUnit: 18, role: "extender" },
      { qty: 3, unit: "cups", name: "frozen peas (~1 × 12-oz bag)", kcalPerUnit: 118, proteinPerUnit: 8, role: "veg" },
      { qty: 2.5, unit: "cups", name: "diced carrots (~3–4 large carrots)", kcalPerUnit: 52, proteinPerUnit: 1.2, role: "veg" }
    ],
    instructions: [
      "Sauté onions and garlic, brown turkey, stir in tomato paste, Worcestershire, broth, and veggies, and simmer until thickened.",
      "Portion into 10 containers and top with light gravy or cheese before serving."
    ]
  },
  "philly-cheesesteak": {
    category: "lunch",
    title: "Philly Cheesesteak",
    summary: "Sliced sirloin steak sautéed with bell peppers, onions, and mushrooms, melted with reduced-fat Provolone.",
    yourToppingText: "3 oz steak + 1 cup veggies + 1 slice Provolone",
    yourPotatoMacros: "~350–380 kcal, ~28g protein",
    yourRiceMacros: "~325–355 kcal, ~27g protein",
    hisToppingText: "6.5 oz steak + 1.5 cups veggies + 2 slices Provolone",
    hisPotatoMacros: "~750–800 kcal, ~55g protein",
    hisRiceMacros: "~700–750 kcal, ~53g protein",
    baseYourProteinG: 28,
    baseHisProteinG: 55,
    extenderSummary: "Budget extender: stretches sirloin with extra sliced mushrooms, bell peppers, and onions.",
    extenderNote: "Extender lowers steak from 4.75 lbs to 3 lbs and boosts mushrooms + peppers for bulk.",
    ingredients: [
      { qty: 4.75, unit: "lbs", name: "thinly sliced sirloin steak", kcalPerUnit: 720, proteinPerUnit: 118, role: "protein" },
      { qty: 5, unit: "cups", name: "sliced bell peppers (~3–4 large peppers)", kcalPerUnit: 39, proteinPerUnit: 1.5, role: "veg" },
      { qty: 3.5, unit: "cups", name: "sliced onions (~2 large onions)", kcalPerUnit: 64, proteinPerUnit: 1.8, role: "veg" },
      { qty: 4, unit: "cups", name: "sliced mushrooms (~12–16 oz / 1.5–2 packs)", kcalPerUnit: 15, proteinPerUnit: 2.2, role: "veg" },
      { qty: 15, unit: "slices", name: "reduced-fat Provolone cheese", kcalPerUnit: 70, proteinPerUnit: 6, role: "dairy" },
      { qty: 2, unit: "tbsp", name: "olive oil", kcalPerUnit: 120, proteinPerUnit: 0, role: "fat" }
    ],
    extenderIngredients: [
      { qty: 3, unit: "lbs", name: "thinly sliced sirloin steak", kcalPerUnit: 720, proteinPerUnit: 118, role: "protein" },
      { qty: 8, unit: "cups", name: "sliced mushrooms (~24–32 oz / 3–4 packs) (extender)", kcalPerUnit: 15, proteinPerUnit: 2.2, role: "extender" },
      { qty: 6, unit: "cups", name: "sliced bell peppers (~4–5 large peppers) (extender)", kcalPerUnit: 39, proteinPerUnit: 1.5, role: "extender" },
      { qty: 4, unit: "cups", name: "sliced onions (~3 large onions)", kcalPerUnit: 64, proteinPerUnit: 1.8, role: "veg" },
      { qty: 15, unit: "slices", name: "reduced-fat Provolone cheese", kcalPerUnit: 70, proteinPerUnit: 6, role: "dairy" }
    ],
    instructions: [
      "Sear sliced sirloin over high heat; remove and sauté peppers, onions, and mushrooms.",
      "Combine and top with Provolone until melted over the base."
    ]
  },
  "broccoli-cheddar-chicken": {
    category: "lunch",
    title: "Creamy Broccoli & Cheddar Chicken",
    summary: "Diced chicken breast and broccoli coated in a Greek yogurt cheddar sauce.",
    yourToppingText: "3.5 oz chicken + 2 cups broccoli + 3 tbsp sauce",
    yourPotatoMacros: "~330–360 kcal, ~35g protein",
    yourRiceMacros: "~305–335 kcal, ~34g protein",
    hisToppingText: "7 oz chicken + 2 cups broccoli + 1/3 cup sauce + extra cheese",
    hisPotatoMacros: "~700–760 kcal, ~65g protein",
    hisRiceMacros: "~650–710 kcal, ~63g protein",
    baseYourProteinG: 35,
    baseHisProteinG: 65,
    extenderSummary: "Budget extender: adds extra broccoli florets and white beans to lower chicken cost.",
    extenderNote: "Extender swaps ~1.5 lbs chicken for 3 cups white beans + extra broccoli.",
    ingredients: [
      { qty: 5.25, unit: "lbs", name: "boneless skinless chicken breast, diced", kcalPerUnit: 748, proteinPerUnit: 141, role: "protein" },
      { qty: 20, unit: "cups", name: "broccoli florets (~6.5–7.5 lbs crowns)", kcalPerUnit: 31, proteinPerUnit: 2.6, role: "veg" },
      { qty: 3, unit: "cups", name: "plain Greek yogurt + sharp cheddar sauce base", kcalPerUnit: 240, proteinPerUnit: 25, role: "dairy" },
      { qty: 1.25, unit: "cups", name: "extra shredded cheddar (for His Portion)", kcalPerUnit: 320, proteinPerUnit: 28, role: "dairy" }
    ],
    extenderIngredients: [
      { qty: 3.75, unit: "lbs", name: "boneless skinless chicken breast, diced", kcalPerUnit: 748, proteinPerUnit: 141, role: "protein" },
      { qty: 3, unit: "cups", name: "white beans, rinsed (extender)", kcalPerUnit: 220, proteinPerUnit: 15, role: "extender" },
      { qty: 24, unit: "cups", name: "broccoli florets (extender volume)", kcalPerUnit: 31, proteinPerUnit: 2.6, role: "veg" }
    ],
    instructions: [
      "Cook diced chicken and steam broccoli.",
      "Warm the Greek yogurt cheddar sauce gently (do not boil) and fold over the chicken and broccoli."
    ]
  },
  "pulled-pork-carnitas": {
    category: "lunch",
    title: "Pulled Pork Carnitas & Fajita Veggies",
    summary: "Shredded pork loin with citrus-spiced fajita veggies, pico de gallo, and Greek yogurt.",
    yourToppingText: "3.5 oz pork + 1 cup veggies + pico + 2 tbsp Greek yogurt",
    yourPotatoMacros: "~350–380 kcal, ~32g protein",
    yourRiceMacros: "~325–355 kcal, ~31g protein",
    hisToppingText: "7.5 oz pork + 1.5 cups veggies + pico + 1/4 cup Greek yogurt",
    hisPotatoMacros: "~730–790 kcal, ~60g protein",
    hisRiceMacros: "~680–740 kcal, ~58g protein",
    baseYourProteinG: 32,
    baseHisProteinG: 60,
    extenderSummary: "Budget extender: mixes black beans and extra fajita peppers/onions into the shredded pork.",
    extenderNote: "Extender adds 3.5 cups black beans to stretch pork loin.",
    ingredients: [
      { qty: 5.5, unit: "lbs", name: "lean pork loin, shredded", kcalPerUnit: 650, proteinPerUnit: 96, role: "protein" },
      { qty: 7.5, unit: "cups", name: "sliced bell peppers (~5–6 large peppers)", kcalPerUnit: 39, proteinPerUnit: 1.5, role: "veg" },
      { qty: 5, unit: "cups", name: "sliced onions (~3 large onions)", kcalPerUnit: 64, proteinPerUnit: 1.8, role: "veg" },
      { qty: 3, unit: "cups", name: "pico de gallo (~2 × 12-oz tubs)", kcalPerUnit: 36, proteinPerUnit: 1, role: "sauce" },
      { qty: 2.25, unit: "cups", name: "plain Greek yogurt", kcalPerUnit: 130, proteinPerUnit: 23, role: "dairy" },
      { qty: 0.5, unit: "cup", name: "lime juice (citrus braise)", kcalPerUnit: 45, proteinPerUnit: 0.5, role: "sauce" },
      { qty: 2, unit: "tbsp", name: "fajita seasoning (cumin, garlic, chili powder, paprika)", kcalPerUnit: 12, proteinPerUnit: 0.5, role: "seasoning" }
    ],
    extenderIngredients: [
      { qty: 3.5, unit: "lbs", name: "lean pork loin, shredded", kcalPerUnit: 650, proteinPerUnit: 96, role: "protein" },
      { qty: 3.5, unit: "cups", name: "black beans, rinsed (extender)", kcalPerUnit: 227, proteinPerUnit: 15, role: "extender" },
      { qty: 9, unit: "cups", name: "sliced bell peppers (~5–6 large peppers)", kcalPerUnit: 39, proteinPerUnit: 1.5, role: "veg" },
      { qty: 6, unit: "cups", name: "sliced onions (~3 large onions)", kcalPerUnit: 64, proteinPerUnit: 1.8, role: "veg" }
    ],
    instructions: [
      "Braise or pressure-cook pork loin with lime juice, cumin, and garlic until shreddable.",
      "Sauté fajita peppers and onions; assemble with pico and Greek yogurt."
    ]
  },
  "greek-gyro-chicken": {
    category: "lunch",
    title: "Greek Gyro Chicken",
    summary: "Lemon-oregano chicken paired with cucumber-tomato salad, tzatziki, and light feta.",
    yourToppingText: "3 oz chicken + 1/2 cup salad + 2 tbsp tzatziki + 1 tbsp feta",
    yourPotatoMacros: "~380–410 kcal, ~32g protein",
    yourRiceMacros: "~355–385 kcal, ~31g protein",
    hisToppingText: "7 oz chicken + 1 cup salad + 1/4 cup tzatziki + 2 tbsp feta",
    hisPotatoMacros: "~750–810 kcal, ~60g protein",
    hisRiceMacros: "~700–760 kcal, ~58g protein",
    baseYourProteinG: 32,
    baseHisProteinG: 60,
    extenderSummary: "Budget extender: adds chickpeas and extra cucumber/tomato salad.",
    extenderNote: "Extender adds 3 cups chickpeas to reduce chicken needed.",
    ingredients: [
      { qty: 5, unit: "lbs", name: "chicken breast, marinated in lemon, garlic & oregano", kcalPerUnit: 748, proteinPerUnit: 141, role: "protein" },
      { qty: 4, unit: "cups", name: "diced cucumber (~2–3 medium cucumbers)", kcalPerUnit: 16, proteinPerUnit: 0.7, role: "veg" },
      { qty: 3.5, unit: "cups", name: "diced tomatoes (~4–5 medium Roma/vine tomatoes)", kcalPerUnit: 32, proteinPerUnit: 1.6, role: "veg" },
      { qty: 3, unit: "cups", name: "tzatziki (~2 × 12-oz tubs)", kcalPerUnit: 150, proteinPerUnit: 7, role: "sauce" },
      { qty: 1, unit: "cup", name: "reduced-fat crumbled feta", kcalPerUnit: 300, proteinPerUnit: 21, role: "dairy" }
    ],
    extenderIngredients: [
      { qty: 3.5, unit: "lbs", name: "chicken breast, marinated", kcalPerUnit: 748, proteinPerUnit: 141, role: "protein" },
      { qty: 3, unit: "cups", name: "chickpeas, rinsed (extender)", kcalPerUnit: 269, proteinPerUnit: 14.5, role: "extender" },
      { qty: 5, unit: "cups", name: "diced cucumber (~2–3 medium cucumbers)", kcalPerUnit: 16, proteinPerUnit: 0.7, role: "veg" },
      { qty: 4, unit: "cups", name: "diced tomatoes (~4–5 medium Roma/vine tomatoes)", kcalPerUnit: 32, proteinPerUnit: 1.6, role: "veg" }
    ],
    instructions: [
      "Grill or bake marinated chicken and slice.",
      "Top potato or rice with warm chicken, cool cucumber-tomato mix, tzatziki, and feta."
    ]
  },
  "filipino-chicken-adobo": {
    category: "lunch",
    title: "Filipino Chicken Adobo & Garlic Cabbage",
    summary: "Soy-vinegar braised chicken with garlic cabbage for your portion and garlic green beans + hard-boiled egg for his portion.",
    yourToppingText: "3.5 oz adobo chicken + 1 cup cabbage",
    yourPotatoMacros: "~360–390 kcal, ~32g protein",
    yourRiceMacros: "~335–365 kcal, ~31g protein",
    hisToppingText: "8 oz adobo chicken + 1.5 cups garlic green beans + 1 egg",
    hisPotatoMacros: "~780–830 kcal, ~72g protein",
    hisRiceMacros: "~730–780 kcal, ~70g protein",
    baseYourProteinG: 32,
    baseHisProteinG: 72,
    extenderSummary: "Budget extender: uses chicken leg quarters/thighs + extra garlic cabbage & green beans.",
    extenderNote: "Extender adds extra garlic cabbage (Your Portion) and garlic green beans (His Portion).",
    ingredients: [
      { qty: 5.75, unit: "lbs", name: "chicken breast/thigh mix", kcalPerUnit: 748, proteinPerUnit: 132, role: "protein" },
      { qty: 0.75, unit: "cup", name: "soy sauce", kcalPerUnit: 100, proteinPerUnit: 10, role: "sauce" },
      { qty: 0.5, unit: "cup", name: "white vinegar", kcalPerUnit: 20, proteinPerUnit: 0, role: "sauce" },
      { qty: 5, unit: "cups", name: "shredded garlic cabbage (~1/2 large head) (for Your Portion)", kcalPerUnit: 22, proteinPerUnit: 1.1, role: "veg" },
      { qty: 7.5, unit: "cups", name: "garlic green beans, cut 1-inch (~1.5–2 lbs fresh) (for His Portion)", kcalPerUnit: 31, proteinPerUnit: 1.8, role: "veg" },
      { qty: 10, unit: "cloves", name: "garlic, minced", kcalPerUnit: 4.5, proteinPerUnit: 0.2, role: "seasoning" },
      { qty: 5, unit: "large", name: "hard-boiled eggs (for His Portion)", kcalPerUnit: 78, proteinPerUnit: 6.3, role: "protein" }
    ],
    extenderIngredients: [
      { qty: 4.5, unit: "lbs", name: "chicken leg quarters/thighs", kcalPerUnit: 820, proteinPerUnit: 118, role: "protein" },
      { qty: 6.5, unit: "cups", name: "shredded cabbage, sautéed with garlic (~2/3 large head) (for Your Portion)", kcalPerUnit: 22, proteinPerUnit: 1.1, role: "extender" },
      { qty: 10, unit: "cups", name: "garlic green beans, cut 1-inch (~1.5–2 lbs fresh) (for His Portion)", kcalPerUnit: 31, proteinPerUnit: 1.8, role: "extender" },
      { qty: 5, unit: "large", name: "hard-boiled eggs (for His Portion)", kcalPerUnit: 78, proteinPerUnit: 6.3, role: "protein" }
    ],
    instructions: [
      "Simmer chicken with garlic, bay leaves, peppercorns, soy sauce, and vinegar until tender.",
      "Sauté garlic cabbage for your bowls and garlic green beans for his; portion with adobo sauce."
    ]
  },
  "spicy-tuna-melt": {
    category: "lunch",
    title: "Spicy Tuna Melt & Dill Pickle",
    summary: "Greek yogurt tuna salad with diced dill pickles, celery, and melted cheddar.",
    yourToppingText: "1/2 cup tuna salad + 1/2 slice cheddar",
    yourPotatoMacros: "~320–350 kcal, ~30g protein",
    yourRiceMacros: "~295–325 kcal, ~29g protein",
    hisToppingText: "1.5 cans tuna salad + 1.5 slices cheddar",
    hisPotatoMacros: "~680–730 kcal, ~68g protein",
    hisRiceMacros: "~630–680 kcal, ~66g protein",
    baseYourProteinG: 30,
    baseHisProteinG: 68,
    extenderSummary: "Budget extender: folds in diced celery/cucumbers and extra Greek yogurt.",
    extenderNote: "Extender adds diced celery & pickles and extra yogurt for volume.",
    ingredients: [
      { qty: 10, unit: "cans", name: "chunk light tuna, drained", kcalPerUnit: 100, proteinPerUnit: 22, role: "protein" },
      { qty: 2.5, unit: "cups", name: "Greek yogurt + sriracha/hot sauce", kcalPerUnit: 140, proteinPerUnit: 23, role: "dairy" },
      { qty: 0.75, unit: "cup", name: "diced dill pickles (~3–4 large spears / ~1/2 small jar)", kcalPerUnit: 15, proteinPerUnit: 0.3, role: "veg" },
      { qty: 0.75, unit: "cup", name: "diced celery (~2–3 stalks)", kcalPerUnit: 16, proteinPerUnit: 0.7, role: "veg" },
      { qty: 10, unit: "slices", name: "reduced-fat cheddar", kcalPerUnit: 70, proteinPerUnit: 6, role: "dairy" }
    ],
    extenderIngredients: [
      { qty: 8, unit: "cans", name: "chunk light tuna, drained", kcalPerUnit: 100, proteinPerUnit: 22, role: "protein" },
      { qty: 1.5, unit: "cups", name: "diced celery (extender)", kcalPerUnit: 16, proteinPerUnit: 0.7, role: "extender" },
      { qty: 1.25, unit: "cups", name: "diced dill pickles (extender)", kcalPerUnit: 15, proteinPerUnit: 0.3, role: "extender" },
      { qty: 3, unit: "cups", name: "Greek yogurt + sriracha", kcalPerUnit: 140, proteinPerUnit: 23, role: "dairy" }
    ],
    instructions: [
      "Mix drained tuna with Greek yogurt, hot sauce, pickles, and celery.",
      "Spoon over warm potato or rice and broil/melt cheddar on top."
    ]
  },
  "cottage-cheese-bacon-egg": {
    category: "lunch",
    title: 'Cottage Cheese "Loaded" Bacon & Egg',
    summary: "Whipped cottage cheese with hard-boiled eggs, bacon bits, and green onions.",
    yourToppingText: "1/2 cup cottage cheese + 1 egg + 1 tbsp bacon bits",
    yourPotatoMacros: "~340–370 kcal, ~28g protein",
    yourRiceMacros: "~315–345 kcal, ~27g protein",
    hisToppingText: "1 cup cottage cheese + 3 eggs + 3 tbsp bacon bits + 1/4 cup cheddar",
    hisPotatoMacros: "~760–810 kcal, ~62g protein",
    hisRiceMacros: "~710–760 kcal, ~60g protein",
    baseYourProteinG: 28,
    baseHisProteinG: 62,
    extenderSummary: "Budget extender: boosts cottage cheese and adds sautéed spinach.",
    extenderNote: "Extender adds 6 cups spinach to lower egg/bacon cost.",
    ingredients: [
      { qty: 7.5, unit: "cups", name: "low-fat cottage cheese, whipped", kcalPerUnit: 180, proteinPerUnit: 24, role: "dairy" },
      { qty: 20, unit: "large", name: "hard-boiled eggs", kcalPerUnit: 78, proteinPerUnit: 6.3, role: "protein" },
      { qty: 1.25, unit: "cups", name: "center-cut bacon bits", kcalPerUnit: 280, proteinPerUnit: 28, role: "protein" },
      { qty: 1.25, unit: "cups", name: "shredded cheddar (for His Portion)", kcalPerUnit: 320, proteinPerUnit: 28, role: "dairy" },
      { qty: 1, unit: "cup", name: "sliced green onions", kcalPerUnit: 32, proteinPerUnit: 1.8, role: "veg" }
    ],
    extenderIngredients: [
      { qty: 9, unit: "cups", name: "low-fat cottage cheese, whipped", kcalPerUnit: 180, proteinPerUnit: 24, role: "dairy" },
      { qty: 6, unit: "cups", name: "sautéed spinach (extender)", kcalPerUnit: 40, proteinPerUnit: 5, role: "extender" },
      { qty: 15, unit: "large", name: "hard-boiled eggs", kcalPerUnit: 78, proteinPerUnit: 6.3, role: "protein" }
    ],
    instructions: [
      "Blend or whip cottage cheese until smooth.",
      "Assemble with chopped eggs, bacon bits, green onions, and cheddar."
    ]
  },
  "korean-gochujang-pork": {
    category: "lunch",
    title: "Korean Gochujang Pork & Slaw",
    summary: "Sweet-heat gochujang braised pork loin with coleslaw for your portion and steamed broccoli + diced bell peppers + jammy egg for his portion.",
    yourToppingText: "3.5 oz gochujang pork + 1 cup slaw",
    yourPotatoMacros: "~360–390 kcal, ~31g protein",
    yourRiceMacros: "~335–365 kcal, ~30g protein",
    hisToppingText: "8 oz gochujang pork + 1.5 cups broccoli & bell peppers + 1 jammy egg",
    hisPotatoMacros: "~790–840 kcal, ~70g protein",
    hisRiceMacros: "~735–785 kcal, ~68g protein",
    baseYourProteinG: 31,
    baseHisProteinG: 70,
    extenderSummary: "Budget extender: stretches pork loin with extra slaw/veggies and edamame.",
    extenderNote: "Extender adds 3 cups shelled edamame + extra slaw/veggies.",
    ingredients: [
      { qty: 4.5, unit: "lbs", name: "lean pork loin", kcalPerUnit: 650, proteinPerUnit: 96, role: "protein" },
      { qty: 0.5, unit: "cup", name: "gochujang", kcalPerUnit: 360, proteinPerUnit: 6, role: "sauce" },
      { qty: 0.5, unit: "cup", name: "low-sodium soy sauce", kcalPerUnit: 70, proteinPerUnit: 8, role: "sauce" },
      { qty: 3, unit: "tbsp", name: "rice vinegar (for pork)", kcalPerUnit: 0, proteinPerUnit: 0, role: "sauce" },
      { qty: 3.5, unit: "tbsp", name: "rice vinegar (for slaw)", kcalPerUnit: 0, proteinPerUnit: 0, role: "sauce" },
      { qty: 5, unit: "cups", name: "coleslaw mix (~1 × 14-oz bag) (for Your Portion)", kcalPerUnit: 25, proteinPerUnit: 1, role: "veg" },
      { qty: 4.5, unit: "cups", name: "steamed broccoli florets (~1.5 lbs crowns) (for His Portion)", kcalPerUnit: 31, proteinPerUnit: 2.6, role: "veg" },
      { qty: 3, unit: "cups", name: "diced bell peppers (~2–2.5 large peppers) (for His Portion)", kcalPerUnit: 33, proteinPerUnit: 1.5, role: "veg" },
      { qty: 5, unit: "large", name: "eggs, jammy-boiled 6.5 min (for His Portion)", kcalPerUnit: 72, proteinPerUnit: 6.3, role: "protein" },
      { qty: 1.5, unit: "tbsp", name: "toasted sesame oil (for slaw)", kcalPerUnit: 120, proteinPerUnit: 0, role: "fat" },
      { qty: 2, unit: "tbsp", name: "sesame seeds (for slaw)", kcalPerUnit: 52, proteinPerUnit: 1.6, role: "seasoning" }
    ],
    extenderIngredients: [
      { qty: 3, unit: "lbs", name: "lean pork loin", kcalPerUnit: 650, proteinPerUnit: 96, role: "protein" },
      { qty: 3, unit: "cups", name: "shelled edamame (~1 × 16-oz frozen bag) (extender)", kcalPerUnit: 188, proteinPerUnit: 18.5, role: "extender" },
      { qty: 6.5, unit: "cups", name: "coleslaw mix (~1 × 14-oz bag) (for Your Portion)", kcalPerUnit: 25, proteinPerUnit: 1, role: "veg" },
      { qty: 5.5, unit: "cups", name: "steamed broccoli florets (~1.5 lbs crowns) (for His Portion)", kcalPerUnit: 31, proteinPerUnit: 2.6, role: "veg" },
      { qty: 4, unit: "cups", name: "diced bell peppers (~2–2.5 large peppers) (for His Portion)", kcalPerUnit: 33, proteinPerUnit: 1.5, role: "veg" }
    ],
    instructions: [
      "Pressure-cook pork with gochujang, soy sauce, vinegar, garlic, and ginger; shred and toss in glaze.",
      "Keep your coleslaw dry during prep and dress right before serving; pair his bowls with steamed broccoli and bell peppers."
    ]
  },
  "lentil-turkey-sloppy-joe": {
    category: "lunch",
    title: "Lentil & Ground Turkey Sloppy Joe",
    summary: "50/50 lean turkey and brown lentils simmered in a savory tomato-Worcestershire sauce.",
    yourToppingText: "1/2 cup mix + 2 tbsp Greek yogurt",
    yourPotatoMacros: "~340–370 kcal, ~27g protein",
    yourRiceMacros: "~315–345 kcal, ~26g protein",
    hisToppingText: "1.5 cups mix + 1/4 cup cheddar + 2 tbsp Greek yogurt",
    hisPotatoMacros: "~760–810 kcal, ~60g protein",
    hisRiceMacros: "~710–760 kcal, ~58g protein",
    baseYourProteinG: 27,
    baseHisProteinG: 60,
    extenderSummary: "Budget extender: shifts to 70/30 lentils-to-turkey with extra diced bell peppers.",
    extenderNote: "Extender adds 2 more cups lentils & 3 cups diced peppers.",
    ingredients: [
      { qty: 3, unit: "lbs", name: "93/7 lean ground turkey", kcalPerUnit: 680, proteinPerUnit: 92, role: "protein" },
      { qty: 5, unit: "cups", name: "cooked brown lentils", kcalPerUnit: 230, proteinPerUnit: 18, role: "protein" },
      { qty: 3, unit: "cups", name: "tomato sauce + Worcestershire + mustard", kcalPerUnit: 90, proteinPerUnit: 3, role: "sauce" },
      { qty: 2, unit: "cups", name: "plain Greek yogurt", kcalPerUnit: 130, proteinPerUnit: 23, role: "dairy" },
      { qty: 1.25, unit: "cups", name: "reduced-fat shredded cheddar (for His Portion)", kcalPerUnit: 320, proteinPerUnit: 28, role: "dairy" }
    ],
    extenderIngredients: [
      { qty: 2, unit: "lbs", name: "93/7 lean ground turkey", kcalPerUnit: 680, proteinPerUnit: 92, role: "protein" },
      { qty: 7, unit: "cups", name: "cooked brown lentils (extender)", kcalPerUnit: 230, proteinPerUnit: 18, role: "extender" },
      { qty: 3, unit: "cups", name: "diced bell peppers (extender)", kcalPerUnit: 39, proteinPerUnit: 1.5, role: "veg" }
    ],
    instructions: [
      "Brown turkey, fold in cooked lentils and sauce, and simmer 15 minutes.",
      "Serve over potato or rice with Greek yogurt (and cheddar for his bowl)."
    ]
  },
  "bbq-chicken-pinto": {
    category: "lunch",
    title: "BBQ Chicken & Pinto Bean",
    summary: "Light BBQ-glazed chicken with pinto beans, Greek yogurt slaw for your portion, and roasted zucchini + bell peppers for his portion.",
    yourToppingText: "3 oz chicken + 1/4 cup pinto beans + 1/2 cup slaw",
    yourPotatoMacros: "~360–390 kcal, ~32g protein",
    yourRiceMacros: "~335–365 kcal, ~31g protein",
    hisToppingText: "7 oz chicken + 1/2 cup pinto beans + 1 cup roasted zucchini & bell peppers",
    hisPotatoMacros: "~770–820 kcal, ~70g protein",
    hisRiceMacros: "~720–770 kcal, ~68g protein",
    baseYourProteinG: 32,
    baseHisProteinG: 70,
    extenderSummary: "Budget extender: doubles pinto beans and adds extra slaw/veggies.",
    extenderNote: "Extender adds 3.5 cups pinto beans to cut chicken cost.",
    ingredients: [
      { qty: 5, unit: "lbs", name: "chicken breast, shredded", kcalPerUnit: 748, proteinPerUnit: 141, role: "protein" },
      { qty: 1.5, unit: "cups", name: "no-sugar-added BBQ sauce", kcalPerUnit: 140, proteinPerUnit: 0, role: "sauce" },
      { qty: 3.75, unit: "cups", name: "pinto beans, rinsed (~2.5 × 15-oz cans)", kcalPerUnit: 245, proteinPerUnit: 15, role: "protein" },
      { qty: 2.5, unit: "cups", name: "Greek yogurt coleslaw (~1/2 × 14-oz bag) (for Your Portion)", kcalPerUnit: 65, proteinPerUnit: 3, role: "veg" },
      { qty: 2.5, unit: "cups", name: "roasted zucchini (~2 medium zucchini) (for His Portion)", kcalPerUnit: 21, proteinPerUnit: 1.5, role: "veg" },
      { qty: 2.5, unit: "cups", name: "roasted bell peppers (~2–2.5 large peppers) (for His Portion)", kcalPerUnit: 29, proteinPerUnit: 0.9, role: "veg" }
    ],
    extenderIngredients: [
      { qty: 3.25, unit: "lbs", name: "chicken breast, shredded", kcalPerUnit: 748, proteinPerUnit: 141, role: "protein" },
      { qty: 7.25, unit: "cups", name: "pinto beans, rinsed (extender)", kcalPerUnit: 245, proteinPerUnit: 15, role: "extender" },
      { qty: 3.5, unit: "cups", name: "Greek yogurt coleslaw (~1/2 × 14-oz bag) (for Your Portion)", kcalPerUnit: 65, proteinPerUnit: 3, role: "veg" },
      { qty: 3.25, unit: "cups", name: "roasted zucchini (~2 medium zucchini) (for His Portion)", kcalPerUnit: 21, proteinPerUnit: 1.5, role: "veg" },
      { qty: 3.25, unit: "cups", name: "roasted bell peppers (~2–2.5 large peppers) (for His Portion)", kcalPerUnit: 29, proteinPerUnit: 0.9, role: "veg" }
    ],
    instructions: [
      "Toss shredded chicken with BBQ sauce and warm pinto beans.",
      "Top your bowls with chilled slaw right before eating; pair his with roasted zucchini and bell peppers."
    ]
  },
  "filipino-pork-bistek": {
    category: "lunch",
    title: "Filipino Pork Bistek & Caramelized Onions",
    summary: "Citrus-soy braised pork loin topped with sweet caramelized onion rings.",
    yourToppingText: "3.5 oz pork + 1/2 cup onions",
    yourPotatoMacros: "~360–390 kcal, ~32g protein",
    yourRiceMacros: "~335–365 kcal, ~31g protein",
    hisToppingText: "8 oz pork + 1 cup onions + 1 egg",
    hisPotatoMacros: "~790–840 kcal, ~72g protein",
    hisRiceMacros: "~740–790 kcal, ~70g protein",
    baseYourProteinG: 32,
    baseHisProteinG: 72,
    extenderSummary: "Budget extender: adds extra caramelized onions and hard-boiled eggs.",
    extenderNote: "Extender adds 4 cups onions & 5 extra eggs to stretch pork loin.",
    ingredients: [
      { qty: 5.75, unit: "lbs", name: "lean pork loin", kcalPerUnit: 650, proteinPerUnit: 96, role: "protein" },
      { qty: 0.75, unit: "cup", name: "soy sauce + lemon juice", kcalPerUnit: 80, proteinPerUnit: 8, role: "sauce" },
      { qty: 7.5, unit: "cups", name: "sliced onions, caramelized (~4–5 large)", kcalPerUnit: 90, proteinPerUnit: 1.8, role: "veg" },
      { qty: 5, unit: "large", name: "eggs (for His Portion)", kcalPerUnit: 78, proteinPerUnit: 6.3, role: "protein" }
    ],
    extenderIngredients: [
      { qty: 4, unit: "lbs", name: "lean pork loin", kcalPerUnit: 650, proteinPerUnit: 96, role: "protein" },
      { qty: 11.5, unit: "cups", name: "sliced onions, caramelized (extender)", kcalPerUnit: 90, proteinPerUnit: 1.8, role: "extender" },
      { qty: 10, unit: "large", name: "eggs (extender protein)", kcalPerUnit: 78, proteinPerUnit: 6.3, role: "extender" }
    ],
    instructions: [
      "Caramelize onions and set aside; sear and braise pork in citrus-soy marinade until tender.",
      "Spoon onions and pan sauce over each portion."
    ]
  },
  "teriyaki-chicken-slaw": {
    category: "lunch",
    title: "Teriyaki Chicken & Crispy Sesame Slaw",
    summary: "Soy-ginger-honey glazed chicken with sesame slaw for your portion and steamed broccoli + sugar snap peas for his portion.",
    yourToppingText: "3.5 oz chicken + 1 cup slaw",
    yourPotatoMacros: "~365–395 kcal, ~32g protein",
    yourRiceMacros: "~340–370 kcal, ~31g protein",
    hisToppingText: "8 oz chicken + 1.5 cups broccoli & snap peas + 1 egg",
    hisPotatoMacros: "~780–830 kcal, ~72g protein",
    hisRiceMacros: "~730–780 kcal, ~70g protein",
    baseYourProteinG: 32,
    baseHisProteinG: 72,
    extenderSummary: "Budget extender: adds extra slaw/veggies and edamame.",
    extenderNote: "Extender adds 3 cups edamame + extra slaw/veggies.",
    ingredients: [
      { qty: 5.75, unit: "lbs", name: "chicken breast", kcalPerUnit: 748, proteinPerUnit: 141, role: "protein" },
      { qty: 1.5, unit: "cups", name: "light teriyaki glaze", kcalPerUnit: 260, proteinPerUnit: 4, role: "sauce" },
      { qty: 5, unit: "cups", name: "sesame cabbage slaw (~1 × 14-oz bag) (for Your Portion)", kcalPerUnit: 70, proteinPerUnit: 2, role: "veg" },
      { qty: 4.5, unit: "cups", name: "steamed broccoli (~1.5 lbs crowns) (for His Portion)", kcalPerUnit: 31, proteinPerUnit: 2.6, role: "veg" },
      { qty: 3, unit: "cups", name: "sugar snap peas (~1 × 12-oz bag) (for His Portion)", kcalPerUnit: 41, proteinPerUnit: 2.3, role: "veg" },
      { qty: 5, unit: "large", name: "eggs (for His Portion)", kcalPerUnit: 78, proteinPerUnit: 6.3, role: "protein" }
    ],
    extenderIngredients: [
      { qty: 4, unit: "lbs", name: "chicken breast", kcalPerUnit: 748, proteinPerUnit: 141, role: "protein" },
      { qty: 3, unit: "cups", name: "shelled edamame (~1 × 16-oz frozen bag) (extender)", kcalPerUnit: 188, proteinPerUnit: 18.5, role: "extender" },
      { qty: 6.5, unit: "cups", name: "sesame cabbage slaw (~1 × 14-oz bag) (for Your Portion)", kcalPerUnit: 70, proteinPerUnit: 2, role: "veg" },
      { qty: 5.5, unit: "cups", name: "steamed broccoli (~1.5 lbs crowns) (for His Portion)", kcalPerUnit: 31, proteinPerUnit: 2.6, role: "veg" },
      { qty: 4, unit: "cups", name: "sugar snap peas (~1 × 12-oz bag) (for His Portion)", kcalPerUnit: 41, proteinPerUnit: 2.3, role: "veg" }
    ],
    instructions: [
      "Cook chicken and glaze with teriyaki sauce until glossy.",
      "Pair your bowls with sesame slaw and his with steamed broccoli and sugar snap peas plus an optional egg."
    ]
  },
  "cottage-cheese-spinach-artichoke": {
    category: "lunch",
    title: "Whipped Cottage Cheese Spinach & Artichoke",
    summary: "Savory whipped cottage cheese dip with Parmesan, spinach, and artichoke hearts.",
    yourToppingText: "1/2 cup mix + 1 tbsp Parmesan",
    yourPotatoMacros: "~310–340 kcal, ~26g protein",
    yourRiceMacros: "~285–315 kcal, ~25g protein",
    hisToppingText: "1 cup mix + 6 oz chicken + 2 tbsp Parmesan",
    hisPotatoMacros: "~740–790 kcal, ~76g protein",
    hisRiceMacros: "~690–740 kcal, ~74g protein",
    baseYourProteinG: 26,
    baseHisProteinG: 76,
    extenderSummary: "Budget extender: swaps part of his chicken boost for white beans and extra spinach.",
    extenderNote: "Extender adds 2.5 cups white beans + extra spinach.",
    ingredients: [
      { qty: 7.5, unit: "cups", name: "cottage cheese, whipped", kcalPerUnit: 180, proteinPerUnit: 24, role: "dairy" },
      { qty: 3, unit: "cups", name: "chopped spinach (~10 oz frozen)", kcalPerUnit: 40, proteinPerUnit: 5, role: "veg" },
      { qty: 3, unit: "cups", name: "artichoke hearts, chopped (~2 14-oz cans)", kcalPerUnit: 120, proteinPerUnit: 5, role: "veg" },
      { qty: 30, unit: "oz", name: "cooked chicken (for His Portion)", kcalPerUnit: 46.8, proteinPerUnit: 8.8, role: "protein" },
      { qty: 1, unit: "cup", name: "grated Parmesan", kcalPerUnit: 430, proteinPerUnit: 38, role: "dairy" }
    ],
    extenderIngredients: [
      { qty: 8, unit: "cups", name: "cottage cheese, whipped", kcalPerUnit: 180, proteinPerUnit: 24, role: "dairy" },
      { qty: 2.5, unit: "cups", name: "white beans, rinsed (extender)", kcalPerUnit: 220, proteinPerUnit: 15, role: "extender" },
      { qty: 15, unit: "oz", name: "cooked chicken (for His Portion)", kcalPerUnit: 46.8, proteinPerUnit: 8.8, role: "protein" }
    ],
    instructions: [
      "Combine whipped cottage cheese, chopped spinach, artichokes, garlic, and Parmesan.",
      "Warm through and top with chicken for his servings."
    ]
  },
  "honey-garlic-turkey-broccoli": {
    category: "lunch",
    title: "Honey-Garlic Soy Ground Turkey & Broccoli",
    summary: "Honey-garlic-ginger ground turkey served with steamed broccoli.",
    yourToppingText: "3.5 oz turkey mix + 1 cup broccoli",
    yourPotatoMacros: "~350–380 kcal, ~31g protein",
    yourRiceMacros: "~325–355 kcal, ~30g protein",
    hisToppingText: "8 oz turkey mix + 1.5 cups broccoli + 1 egg",
    hisPotatoMacros: "~770–820 kcal, ~70g protein",
    hisRiceMacros: "~720–770 kcal, ~68g protein",
    baseYourProteinG: 31,
    baseHisProteinG: 70,
    extenderSummary: "Budget extender: mixes lentils and extra broccoli into the honey-garlic turkey.",
    extenderNote: "Extender adds 3 cups cooked lentils + extra broccoli.",
    ingredients: [
      { qty: 5.75, unit: "lbs", name: "93/7 lean ground turkey", kcalPerUnit: 680, proteinPerUnit: 92, role: "protein" },
      { qty: 12.5, unit: "cups", name: "steamed broccoli (~4–5 lbs crowns)", kcalPerUnit: 31, proteinPerUnit: 2.6, role: "veg" },
      { qty: 0.75, unit: "cup", name: "honey-garlic-soy sauce", kcalPerUnit: 240, proteinPerUnit: 4, role: "sauce" },
      { qty: 5, unit: "large", name: "eggs (for His Portion)", kcalPerUnit: 78, proteinPerUnit: 6.3, role: "protein" }
    ],
    extenderIngredients: [
      { qty: 3.5, unit: "lbs", name: "93/7 lean ground turkey", kcalPerUnit: 680, proteinPerUnit: 92, role: "protein" },
      { qty: 3, unit: "cups", name: "cooked brown lentils (extender)", kcalPerUnit: 230, proteinPerUnit: 18, role: "extender" },
      { qty: 16, unit: "cups", name: "steamed broccoli (extender volume)", kcalPerUnit: 31, proteinPerUnit: 2.6, role: "veg" }
    ],
    instructions: [
      "Brown ground turkey, stir in honey-garlic-soy sauce until thickened, and serve with broccoli.",
      "Add a fried or jammy egg to his bowls."
    ]
  },
  "cream-cheese-cornbread-muffins": {
    category: "sides",
    cuisine: "American",
    title: "Cream Cheese Cornbread Muffins",
    summary: "Soft, slightly sweet cornbread muffins topped with a creamy cheesecake-style center (10 muffins total; ~223 kcal per muffin on original card).",
    author: "Julie Maestre (Cooked by Julie)",
    sourceUrl: "https://www.cookedbyjulie.com/cream-cheese-cornbread-muffins/",
    added: [],
    removed: [],
    yourPortion: "1 muffin (~223 kcal base)",
    yourMacros: "~223 kcal, ~4g protein",
    hisPortion: "1–2 muffins (~223–446 kcal base)",
    hisMacros: "~223–446 kcal, ~4–8g protein",
    ingredients: [
      { qty: 1, unit: "cup", name: "all-purpose flour (batter)" },
      { qty: 0.5, unit: "cup", name: "cornmeal" },
      { qty: 0.5, unit: "cup", name: "granulated sugar (batter)" },
      { qty: 2.25, unit: "tsp", name: "baking powder" },
      { qty: 0.5, unit: "tsp", name: "salt" },
      { qty: 4, unit: "tbsp", name: "unsalted butter, melted" },
      { qty: 0.25, unit: "cup", name: "vegetable oil" },
      { qty: 0.5, unit: "cup", name: "whole milk" },
      { qty: 2, unit: "large", name: "eggs" },
      { qty: 4, unit: "oz", name: "cream cheese, softened (topping)" },
      { qty: 2, unit: "tbsp", name: "granulated sugar (topping)" },
      { qty: 1, unit: "tsp", name: "all-purpose flour (topping)" }
    ],
    instructions: [
      "Preheat oven to 350°F and line a muffin pan with 10 muffin liners.",
      "Bake for 13–14 minutes at 350°F until set."
    ]
  }
};

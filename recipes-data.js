const RECIPES = {
  "chili-cabbage": {
    category: "lunch",
    title: 'Chili & Cabbage "Loaded"',
    summary: "Hearty lean beef or turkey chili paired with crisp shredded cabbage, reduced-fat Mexican cheese, and cool Greek yogurt.",
    yourToppingText: "1/2 cup chili + 1 cup shredded cabbage + 2 tbsp cheese + 2 tbsp Greek yogurt",
    yourPotatoMacros: "~370–400 kcal, ~30g protein",
    yourRiceMacros: "~345–375 kcal, ~29g protein",
    hisToppingText: "1 cup chili + 6 oz diced chicken/beef + 1 cup cabbage + 1/4 cup cheese + 1/4 cup Greek yogurt",
    hisPotatoMacros: "~1,005 kcal, ~75g protein",
    hisRiceMacros: "~950 kcal, ~73g protein",
    ingredients: [
      { qty: 2, unit: "lbs", name: "93/7 lean ground turkey or beef" },
      { qty: 30, unit: "oz", name: "boneless skinless chicken breast or lean beef (for His 6 oz boost)" },
      { qty: 1.5, unit: "tbsp", name: "chili powder" },
      { qty: 2, unit: "tsp", name: "ground cumin" },
      { qty: 1.5, unit: "tsp", name: "garlic powder" },
      { qty: 1, unit: "tsp", name: "smoked paprika" },
      { qty: 1, unit: "tsp", name: "kosher salt" },
      { qty: 0.5, unit: "tsp", name: "black pepper" }
    ],
    instructions: [
      "Brown ground meat with spices, drain excess fat, stir in tomatoes and beans, and simmer 20–25 minutes.",
      "Portion into 10 containers and keep cheese and Greek yogurt separate until reheating."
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
    ingredients: [
      { qty: 5.75, unit: "lbs", name: "boneless skinless chicken breast" },
      { qty: 12.5, unit: "cups (~4–5 lbs crowns or 4–5 12-oz bags)", name: "broccoli florets" },
      { qty: 0.75, unit: "cup", name: "buffalo hot sauce" },
      { qty: 2.5, unit: "cups", name: "Greek yogurt ranch dressing" },
      { qty: 1.25, unit: "cups", name: "reduced-fat shredded cheddar (for His Portions)" }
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
    ingredients: [
      { qty: 7.5, unit: "cups (~5 15-oz cans black beans, drained/rinsed)", name: "black beans, rinsed" },
      { qty: 10, unit: "cups", name: "fresh spinach" },
      { qty: 30, unit: "oz", name: "cooked diced chicken breast (for His Portions)" },
      { qty: 2.5, unit: "cups", name: "salsa" },
      { qty: 2, unit: "cups", name: "plain nonfat Greek yogurt" },
      { qty: 1.25, unit: "cups", name: "reduced-fat shredded cheese (for His Portions)" }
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
    ingredients: [
      { qty: 5, unit: "lbs", name: "93/7 lean ground turkey" },
      { qty: 2, unit: "medium", name: "yellow onions, diced" },
      { qty: 3, unit: "tbsp", name: "tomato paste" },
      { qty: 2, unit: "tbsp", name: "Worcestershire sauce" },
      { qty: 2, unit: "cups", name: "low-sodium beef or chicken broth" },
      { qty: 5, unit: "cups (~2 16-oz bags mixed veggies)", name: "peas, carrots, and corn/green beans" }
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
    ingredients: [
      { qty: 4.75, unit: "lbs", name: "thinly sliced sirloin steak" },
      { qty: 12.5, unit: "cups (~6–7 bell peppers + 2–3 large onions + 16–24 oz mushrooms)", name: "sliced bell peppers, onions, and mushrooms" },
      { qty: 15, unit: "slices", name: "reduced-fat Provolone cheese" },
      { qty: 2, unit: "tbsp", name: "olive or avocado oil" }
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
    ingredients: [
      { qty: 5.25, unit: "lbs", name: "boneless skinless chicken breast, diced" },
      { qty: 20, unit: "cups (~6.5–7.5 lbs crowns or 6–7 12-oz bags)", name: "broccoli florets" },
      { qty: 3, unit: "cups", name: "plain Greek yogurt + sharp cheddar sauce base" },
      { qty: 1.25, unit: "cups", name: "extra shredded cheddar (for His Portions)" }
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
    ingredients: [
      { qty: 5.5, unit: "lbs", name: "lean pork loin, shredded" },
      { qty: 12.5, unit: "cups (~6–7 bell peppers + 2–3 large onions)", name: "sliced bell peppers and onions" },
      { qty: 3, unit: "cups", name: "pico de gallo" },
      { qty: 2.25, unit: "cups", name: "plain Greek yogurt" }
    ],
    instructions: [
      "Braise or pressure-cook pork loin with orange/lime juice, cumin, and garlic until shreddable.",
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
    ingredients: [
      { qty: 5, unit: "lbs", name: "chicken breast, marinated in lemon, garlic & oregano" },
      { qty: 7.5, unit: "cups (~3–4 English cucumbers + 6–8 Roma tomatoes)", name: "diced cucumber and tomato" },
      { qty: 3, unit: "cups", name: "tzatziki" },
      { qty: 1, unit: "cup", name: "reduced-fat crumbled feta" }
    ],
    instructions: [
      "Grill or bake marinated chicken and slice.",
      "Top potato or rice with warm chicken, cool cucumber-tomato mix, tzatziki, and feta."
    ]
  },
  "filipino-chicken-adobo": {
    category: "lunch",
    title: "Filipino Chicken Adobo & Garlic Cabbage",
    summary: "Soy-vinegar braised chicken with garlic cabbage and a hard-boiled egg for his bowl.",
    yourToppingText: "3.5 oz adobo chicken + 1 cup cabbage",
    yourPotatoMacros: "~360–390 kcal, ~32g protein",
    yourRiceMacros: "~335–365 kcal, ~31g protein",
    hisToppingText: "8 oz adobo chicken + 1.5 cups cabbage + 1 egg",
    hisPotatoMacros: "~780–830 kcal, ~72g protein",
    hisRiceMacros: "~730–780 kcal, ~70g protein",
    ingredients: [
      { qty: 5.75, unit: "lbs", name: "chicken breast/thigh mix" },
      { qty: 0.75, unit: "cup", name: "soy sauce" },
      { qty: 0.5, unit: "cup", name: "cane or white vinegar" },
      { qty: 12.5, unit: "cups (~2 medium green cabbages or 2–3 14-oz bags)", name: "shredded cabbage, sautéed with garlic" },
      { qty: 5, unit: "large", name: "hard-boiled eggs (for His Portions)" }
    ],
    instructions: [
      "Simmer chicken with garlic, bay leaves, peppercorns, soy sauce, and vinegar until tender.",
      "Sauté garlic cabbage and portion with adobo sauce."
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
    ingredients: [
      { qty: 10, unit: "cans", name: "chunk light tuna, drained" },
      { qty: 2.5, unit: "cups", name: "Greek yogurt + sriracha/hot sauce" },
      { qty: 1.5, unit: "cups", name: "diced dill pickles and celery" },
      { qty: 10, unit: "slices", name: "reduced-fat cheddar" }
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
    ingredients: [
      { qty: 7.5, unit: "cups", name: "low-fat cottage cheese, whipped" },
      { qty: 20, unit: "large", name: "hard-boiled eggs" },
      { qty: 1.25, unit: "cups", name: "center-cut bacon bits" },
      { qty: 1.25, unit: "cups", name: "shredded cheddar (for His Portions)" }
    ],
    instructions: [
      "Blend or whip cottage cheese until smooth.",
      "Assemble with chopped eggs, bacon bits, green onions, and cheddar."
    ]
  },
  "korean-gochujang-pork": {
    category: "lunch",
    title: "Korean Gochujang Pork & Slaw",
    summary: "Sweet-heat gochujang braised pork loin topped with crunchy sesame cabbage slaw and a jammy egg for him.",
    yourToppingText: "3.5 oz gochujang pork + 1 cup slaw",
    yourPotatoMacros: "~360–390 kcal, ~31g protein",
    yourRiceMacros: "~335–365 kcal, ~30g protein",
    hisToppingText: "8 oz gochujang pork + 1.5 cups slaw + 1 jammy egg",
    hisPotatoMacros: "~790–840 kcal, ~70g protein",
    hisRiceMacros: "~735–785 kcal, ~68g protein",
    ingredients: [
      { qty: 4.5, unit: "lbs", name: "lean pork loin" },
      { qty: 0.5, unit: "cup", name: "gochujang" },
      { qty: 0.5, unit: "cup", name: "low-sodium soy sauce" },
      { qty: 3, unit: "tbsp", name: "rice vinegar (for pork)" },
      { qty: 3.5, unit: "tbsp", name: "rice vinegar (for slaw)" },
      { qty: 12.5, unit: "cups (~2–3 14–16 oz bags coleslaw mix)", name: "coleslaw mix" },
      { qty: 5, unit: "large", name: "eggs, jammy-boiled 6.5 min (for His Portions)" }
    ],
    instructions: [
      "Pressure-cook pork with gochujang, soy sauce, vinegar, garlic, and ginger; shred and toss in glaze.",
      "Keep coleslaw dry during prep; dress right before serving."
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
    ingredients: [
      { qty: 3, unit: "lbs", name: "93/7 lean ground turkey" },
      { qty: 5, unit: "cups (~2 cups dry lentils or 3 15-oz cans, rinsed)", name: "cooked brown/green lentils" },
      { qty: 3, unit: "cups", name: "tomato sauce + Worcestershire + mustard" },
      { qty: 2, unit: "cups", name: "plain Greek yogurt" }
    ],
    instructions: [
      "Brown turkey, fold in cooked lentils and sauce, and simmer 15 minutes.",
      "Serve over potato or rice with Greek yogurt (and cheddar for his bowl)."
    ]
  },
  "bbq-chicken-pinto": {
    category: "lunch",
    title: "BBQ Chicken & Pinto Bean",
    summary: "Light BBQ-glazed chicken with pinto beans and crisp Greek yogurt slaw.",
    yourToppingText: "3 oz chicken + 1/4 cup pinto beans + 1/2 cup slaw",
    yourPotatoMacros: "~360–390 kcal, ~32g protein",
    yourRiceMacros: "~335–365 kcal, ~31g protein",
    hisToppingText: "7 oz chicken + 1/2 cup pinto beans + 1 cup slaw",
    hisPotatoMacros: "~770–820 kcal, ~70g protein",
    hisRiceMacros: "~720–770 kcal, ~68g protein",
    ingredients: [
      { qty: 5, unit: "lbs", name: "chicken breast, shredded" },
      { qty: 1.5, unit: "cups", name: "no-sugar-added BBQ sauce" },
      { qty: 3.75, unit: "cups (~2.5–3 15-oz cans pinto beans, drained/rinsed)", name: "pinto beans, rinsed" },
      { qty: 7.5, unit: "cups (~1.5 16-oz bags slaw mix + 1.5 cups Greek yogurt dressing)", name: "Greek yogurt coleslaw" }
    ],
    instructions: [
      "Toss shredded chicken with BBQ sauce and warm pinto beans.",
      "Top bowls with chilled slaw right before eating."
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
    ingredients: [
      { qty: 5.75, unit: "lbs", name: "lean pork loin" },
      { qty: 0.75, unit: "cup", name: "soy sauce + calamansi/lemon juice" },
      { qty: 7.5, unit: "cups (~4–5 large yellow/sweet onions)", name: "sliced onions, caramelized" },
      { qty: 5, unit: "large", name: "eggs (for His Portions)" }
    ],
    instructions: [
      "Caramelize onions and set aside; sear and braise pork in citrus-soy marinade until tender.",
      "Spoon onions and pan sauce over each portion."
    ]
  },
  "teriyaki-chicken-slaw": {
    category: "lunch",
    title: "Teriyaki Chicken & Crispy Sesame Slaw",
    summary: "Soy-ginger-honey glazed chicken with crunchy sesame cabbage slaw.",
    yourToppingText: "3.5 oz chicken + 1 cup slaw",
    yourPotatoMacros: "~365–395 kcal, ~32g protein",
    yourRiceMacros: "~340–370 kcal, ~31g protein",
    hisToppingText: "8 oz chicken + 1.5 cups slaw + 1 egg",
    hisPotatoMacros: "~780–830 kcal, ~72g protein",
    hisRiceMacros: "~730–780 kcal, ~70g protein",
    ingredients: [
      { qty: 5.75, unit: "lbs", name: "chicken breast" },
      { qty: 1.5, unit: "cups", name: "light teriyaki glaze" },
      { qty: 12.5, unit: "cups (~2–3 14-oz bags slaw mix + sesame dressing)", name: "sesame cabbage slaw" },
      { qty: 5, unit: "large", name: "eggs (for His Portions)" }
    ],
    instructions: [
      "Cook chicken and glaze with teriyaki sauce until glossy.",
      "Pair with sesame slaw and optional egg."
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
    ingredients: [
      { qty: 7.5, unit: "cups", name: "cottage cheese, whipped" },
      { qty: 6, unit: "cups (~10 oz frozen chopped spinach + 2 14-oz cans artichoke hearts)", name: "chopped spinach & artichoke hearts" },
      { qty: 30, unit: "oz", name: "cooked chicken (for His Portions)" },
      { qty: 1, unit: "cup", name: "grated Parmesan" }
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
    ingredients: [
      { qty: 5.75, unit: "lbs", name: "93/7 lean ground turkey" },
      { qty: 12.5, unit: "cups (~4–5 lbs crowns or 4–5 12-oz bags)", name: "steamed broccoli" },
      { qty: 0.75, unit: "cup", name: "honey-garlic-soy sauce" },
      { qty: 5, unit: "large", name: "eggs (for His Portions)" }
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
    yourPortion: "1 muffin (~223 kcal base; fits ~18–20% of a 1,200 kcal deficit day)",
    yourMacros: "~223 kcal, ~4g protein",
    hisPortion: "1–2 muffins (~223–446 kcal base; fits ~11–22% of a 2,000 kcal deficit day)",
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
      "In a large bowl, whisk together the flour, cornmeal, baking powder, and salt.",
      "In a separate bowl, whisk together the melted butter, vegetable oil, granulated sugar, milk, and eggs until well combined.",
      "Add the wet ingredients to the dry ingredients and mix just until combined—do not overmix.",
      "Divide the batter evenly among the 10 prepared muffin cups.",
      "In a small bowl, mix the softened cream cheese, 2 tbsp granulated sugar, and 1 tsp flour until smooth.",
      "Using a mini cookie scoop, add about 1/2 tablespoon of the cream cheese mixture on top of each muffin.",
      "Bake for 13–14 minutes at 350°F until set and a toothpick inserted into the cornbread comes out clean.",
      "Cool in the pan for a few minutes before transferring to a wire rack; serve warm."
    ]
  }
};

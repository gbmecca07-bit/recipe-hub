const RECIPES = {
  "chili-cabbage": {
    title: 'Chili & Cabbage "Loaded"',
    summary: "Hearty lean beef or turkey chili paired with crisp shredded cabbage, reduced-fat Mexican cheese, and cool Greek yogurt.",
    yourPortion: "1/2 cup chili + 1 cup shredded cabbage + 2 tbsp cheese + 2 tbsp Greek yogurt + 5–6 oz potato",
    yourMacros: "~370–400 kcal, ~30g protein",
    hisPortion: "1 cup chili + 6 oz diced chicken/ground beef + 1 cup cabbage + 1/4 cup cheese + 1/4 cup Greek yogurt + 10–12 oz potato",
    hisMacros: "~1,005 kcal, ~75g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "Russet or Yukon Gold potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "Russet potatoes (for His Portions)" },
      { qty: 2, unit: "lbs", name: "93/7 lean ground turkey or lean ground beef (for chili base)" },
      { qty: 30, unit: "oz (1.88 lbs)", name: "boneless skinless chicken breast or extra lean beef (for His 6 oz protein boost)" },
      { qty: 2, unit: "cans (15 oz each)", name: "kidney or black beans, drained and rinsed" },
      { qty: 1, unit: "can (28 oz)", name: "crushed tomatoes" },
      { qty: 10, unit: "cups", name: "finely shredded green cabbage or coleslaw mix" },
      { qty: 1.88, unit: "cups", name: "reduced-fat shredded Mexican cheese blend" },
      { qty: 1.88, unit: "cups", name: "plain nonfat Greek yogurt" },
      { qty: 3, unit: "tbsp", name: "chili powder, cumin, garlic powder & smoked paprika blend" }
    ],
    instructions: [
      "Bake the 5 smaller potatoes and 5 larger potatoes at 400°F for 45–60 minutes (or in an Instant Pot/air fryer) until fork-tender.",
      "In a large Dutch oven or Instant Pot, brown the 2 lbs ground meat with chili powder, cumin, garlic powder, paprika, salt, and pepper. Drain excess fat.",
      "Stir in crushed tomatoes and drained beans; simmer 20–25 minutes until thick. Meanwhile, cook and dice the extra 30 oz chicken or beef for His Portions.",
      "Portion into 10 meal-prep containers: pack 5 containers with 1/2 cup chili + 1 cup raw shredded cabbage, and 5 containers with 1 cup chili + 6 oz extra meat + 1 cup cabbage.",
      "Store cheese and Greek yogurt separately; add cold on top after reheating the potato and chili."
    ]
  },

  "buffalo-chicken": {
    title: "Buffalo Chicken & Broccoli",
    summary: "Tangy shredded buffalo chicken breast, tender-crisp broccoli florets, and homemade high-protein Greek yogurt ranch.",
    yourPortion: "3.5 oz buffalo chicken + 1 cup broccoli + 2 tbsp Greek yogurt ranch + 5–6 oz potato",
    yourMacros: "~385–415 kcal, ~35g protein",
    hisPortion: "8 oz buffalo chicken + 1.5 cups broccoli + 1/3 cup Greek yogurt ranch + 1/4 cup cheese + 10–12 oz potato",
    hisMacros: "~865 kcal, ~80g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "Russet potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "Russet potatoes (for His Portions)" },
      { qty: 4.5, unit: "lbs", name: "boneless skinless chicken breast (yields ~57.5 oz cooked)" },
      { qty: 1, unit: "cup", name: "Frank's RedHot or Buffalo wing sauce" },
      { qty: 12.5, unit: "cups", name: "broccoli florets" },
      { qty: 2.3, unit: "cups", name: "plain 0% Greek yogurt" },
      { qty: 2.5, unit: "tbsp", name: "dry ranch seasoning mix" },
      { qty: 1.25, unit: "cups", name: "reduced-fat cheddar or crumbled blue cheese (for His Portions)" }
    ],
    instructions: [
      "Cook the 4.5 lbs chicken breasts in an Instant Pot (10 minutes high pressure with 1 cup broth, natural release 5 minutes) or simmer until 165°F, then shred.",
      "Toss the warm shredded chicken with the Buffalo sauce until evenly coated.",
      "Whisk the 0% Greek yogurt with dry ranch seasoning and 2–3 tbsp water until drizzle-able.",
      "Steam or roast the broccoli florets until bright green and tender-crisp.",
      "Assemble 5 containers with 3.5 oz buffalo chicken + 1 cup broccoli, and 5 containers with 8 oz buffalo chicken + 1.5 cups broccoli + 1/4 cup cheese. Pack ranch cups separately."
    ]
  },

  "black-beans-spinach": {
    title: "Savory Black Beans & Spinach",
    summary: "Cumin-lime black beans with wilted baby spinach, fresh pico de gallo, and grilled chicken boost for him.",
    yourPortion: "1/2 cup black bean & spinach mix + 1/4 cup salsa + 2 tbsp Greek yogurt + 5–6 oz potato",
    yourMacros: "~330–360 kcal, ~18g protein",
    hisPortion: "1 cup black bean & spinach mix + 6 oz grilled chicken breast + 1/4 cup salsa + 1/4 cup Greek yogurt + 1/4 cup cheese + 10–12 oz potato",
    hisMacros: "~750–800 kcal, ~55g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 4, unit: "cans (15 oz each)", name: "black beans, drained and rinsed" },
      { qty: 8, unit: "cups", name: "fresh baby spinach" },
      { qty: 2.5, unit: "lbs", name: "boneless skinless chicken breast (yields 30 oz cooked for His Portions)" },
      { qty: 2.5, unit: "cups", name: "salsa or fresh pico de gallo" },
      { qty: 1.88, unit: "cups", name: "plain nonfat Greek yogurt" },
      { qty: 1.25, unit: "cups", name: "reduced-fat Mexican cheese (for His Portions)" },
      { qty: 2, unit: "tbsp", name: "ground cumin, garlic powder & lime juice" }
    ],
    instructions: [
      "Season and grill or pan-sear the chicken breasts until 165°F; slice or dice into 6 oz portions for His 5 lunches.",
      "Simmer the drained black beans in a skillet with 1/2 cup water, cumin, garlic powder, salt, and lime juice for 8–10 minutes, lightly mashing a few beans for creaminess.",
      "Fold the fresh baby spinach into the hot beans in batches until completely wilted.",
      "Divide into 5 containers with 1/2 cup bean-spinach mix and 5 containers with 1 cup bean-spinach mix + 6 oz chicken + 1/4 cup cheese. Pack salsa and Greek yogurt separately."
    ]
  },

  "shepherds-pie": {
    title: "Shepherd's Pie",
    summary: "Savory lean ground turkey simmered with Worcestershire, tomato paste, and mixed vegetables—classic comfort on a potato.",
    yourPortion: "3 oz turkey mix + 5–6 oz potato + 1 tbsp light gravy or low-fat cheddar",
    yourMacros: "~340–370 kcal, ~30g protein",
    hisPortion: "7 oz turkey mix + 10–12 oz potato + 2 tbsp light gravy/cheddar",
    hisMacros: "~720–780 kcal, ~55g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 4, unit: "lbs", name: "93/7 or 99% lean ground turkey (yields ~50 oz cooked)" },
      { qty: 1, unit: "large", name: "yellow onion, finely diced" },
      { qty: 4, unit: "cloves", name: "garlic, minced" },
      { qty: 4, unit: "cups", name: "frozen peas, carrots & green beans mix" },
      { qty: 1.5, unit: "cups", name: "low-sodium beef broth" },
      { qty: 3, unit: "tbsp", name: "tomato paste" },
      { qty: 2, unit: "tbsp", name: "Worcestershire sauce" },
      { qty: 1, unit: "cup", name: "reduced-fat cheddar or prepared light brown gravy" }
    ],
    instructions: [
      "Sauté diced onion and garlic in a large skillet over medium-high heat for 3 minutes, then add the 4 lbs ground turkey and cook until browned.",
      "Stir in tomato paste, Worcestershire sauce, dried thyme, salt, and pepper; cook 1 minute.",
      "Pour in beef broth and frozen mixed vegetables; simmer uncovered for 10–12 minutes until liquid reduces into a rich, thick coating.",
      "Portion 3 oz of the turkey-veggie mixture per container for Your 5 lunches, and 7 oz per container for His 5 lunches. Top with gravy or cheese when reheating."
    ]
  },

  "philly-cheesesteak": {
    title: "Philly Cheesesteak",
    summary: "Tender seared sirloin strips with caramelized peppers, onions, mushrooms, and melted reduced-fat Provolone.",
    yourPortion: "3 oz steak + 1 cup sautéed peppers/onions/mushrooms + 1 slice reduced-fat Provolone + 5–6 oz potato",
    yourMacros: "~350–380 kcal, ~28g protein",
    hisPortion: "6.5 oz steak + 1.5 cups sautéed peppers/onions/mushrooms + 2 slices Provolone + 10–12 oz potato",
    hisMacros: "~750–800 kcal, ~55g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 4, unit: "lbs", name: "top sirloin steak or lean shaved beef (yields ~47.5 oz cooked)" },
      { qty: 4, unit: "large", name: "green bell peppers, thinly sliced" },
      { qty: 2, unit: "large", name: "yellow onions, thinly sliced" },
      { qty: 16, unit: "oz", name: "cremini or white button mushrooms, sliced" },
      { qty: 15, unit: "slices", name: "reduced-fat Provolone cheese (1 slice/yours, 2 slices/his)" },
      { qty: 2, unit: "tbsp", name: "Worcestershire sauce, garlic powder, salt & black pepper" }
    ],
    instructions: [
      "Sauté sliced peppers, onions, and mushrooms in a hot skillet with cooking spray, salt, and pepper for 10–12 minutes until softened and lightly browned. Set aside.",
      "Season thinly sliced sirloin with garlic powder, salt, pepper, and Worcestershire sauce; sear in batches over high heat for 2–3 minutes until just browned.",
      "Divide into 5 containers with 3 oz steak + 1 cup veggies + 1 slice Provolone, and 5 containers with 6.5 oz steak + 1.5 cups veggies + 2 slices Provolone.",
      "Lay the Provolone slices over the hot meat and potato during the final 30 seconds of reheating so it melts cleanly."
    ]
  },

  "broccoli-cheddar-chicken": {
    title: "Creamy Broccoli & Cheddar Chicken",
    summary: "High-protein Greek yogurt sharp cheddar sauce poured over tender chicken breast and steamed broccoli.",
    yourPortion: "3.5 oz chicken + 2 cups broccoli + 3 tbsp Greek yogurt sauce + 5–6 oz potato",
    yourMacros: "~330–360 kcal, ~35g protein",
    hisPortion: "7 oz chicken + 2 cups broccoli + 1/3 cup Greek yogurt sauce + extra cheese + 10–12 oz potato",
    hisMacros: "~700–760 kcal, ~65g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 4.25, unit: "lbs", name: "boneless skinless chicken breast (yields ~52.5 oz cooked)" },
      { qty: 20, unit: "cups", name: "broccoli florets (2 cups per serving)" },
      { qty: 1.75, unit: "cups", name: "plain 0% Greek yogurt" },
      { qty: 1.5, unit: "cups", name: "reduced-fat sharp cheddar cheese (plus 1/2 cup extra for His Portions)" },
      { qty: 0.75, unit: "cup", name: "low-sodium chicken broth" },
      { qty: 1.5, unit: "tsp", name: "garlic powder & dry mustard powder" }
    ],
    instructions: [
      "Poach, bake, or Instant Pot the chicken breasts until 165°F, then dice or shred into bite-sized pieces.",
      "Steam the broccoli florets until tender-crisp.",
      "In a saucepan over LOW heat, warm the chicken broth and whisk in reduced-fat cheddar until smooth. Remove from heat and whisk in the 0% Greek yogurt, garlic powder, and mustard powder (do not boil once yogurt is added).",
      "Pack 5 containers with 3.5 oz chicken + 2 cups broccoli + 3 tbsp sauce, and 5 containers with 7 oz chicken + 2 cups broccoli + 1/3 cup sauce + extra cheddar."
    ]
  },

  "pulled-pork-carnitas": {
    title: "Pulled Pork Carnitas & Fajita Veggies",
    summary: "Citrus-oregano shredded lean pork loin piled with charred fajita peppers, onions, red cabbage, and pico de gallo.",
    yourPortion: "3.5 oz pork + 1 cup fajita veggies + pico de gallo + 2 tbsp Greek yogurt + 5–6 oz potato",
    yourMacros: "~350–380 kcal, ~32g protein",
    hisPortion: "7.5 oz pork + 1.5 cups fajita veggies + pico de gallo + 1/4 cup Greek yogurt + 10–12 oz potato",
    hisMacros: "~730–790 kcal, ~60g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 4.5, unit: "lbs", name: "lean pork loin roast, trimmed (yields ~55 oz cooked)" },
      { qty: 0.5, unit: "cup", name: "fresh lime and orange juice mix" },
      { qty: 2, unit: "tbsp", name: "cumin, Mexican oregano, garlic powder & smoked paprika" },
      { qty: 4, unit: "large", name: "bell peppers (mixed colors), sliced" },
      { qty: 2, unit: "large", name: "red or yellow onions, sliced" },
      { qty: 4, unit: "cups", name: "shredded red cabbage" },
      { qty: 2.5, unit: "cups", name: "fresh pico de gallo" },
      { qty: 1.88, unit: "cups", name: "plain nonfat Greek yogurt" }
    ],
    instructions: [
      "Cut pork loin into large chunks, rub with spices, and cook in an Instant Pot with citrus juice and 1/2 cup water for 35 minutes high pressure (10 min natural release). Shred with forks.",
      "Optional crisp: spread shredded pork on a sheet pan with a splash of cooking liquid and broil 4–5 minutes until edges crisp.",
      "Sauté sliced bell peppers, onions, and red cabbage over high heat until blistered and tender-crisp.",
      "Assemble 5 containers with 3.5 oz carnitas + 1 cup fajita veggies, and 5 containers with 7.5 oz carnitas + 1.5 cups fajita veggies. Pack pico and Greek yogurt separately."
    ]
  },

  "greek-gyro-chicken": {
    title: "Greek Gyro Chicken",
    summary: "Lemon-oregano chicken breast with crisp cucumber-tomato salad, homemade dill tzatziki, and light feta.",
    yourPortion: "3 oz Greek chicken + 1/2 cup cucumber/tomato mix + 2 tbsp Greek yogurt tzatziki + 1 tbsp light feta + 5–6 oz potato",
    yourMacros: "~380–410 kcal, ~32g protein",
    hisPortion: "7 oz Greek chicken + 1 cup cucumber/tomato mix + 1/4 cup Greek yogurt tzatziki + 2 tbsp light feta + 10–12 oz potato",
    hisMacros: "~750–810 kcal, ~60g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 4, unit: "lbs", name: "boneless skinless chicken breast, diced (yields ~50 oz cooked)" },
      { qty: 3, unit: "tbsp", name: "dried oregano, garlic powder, lemon juice & olive oil marinade" },
      { qty: 4, unit: "cups", name: "diced English cucumber" },
      { qty: 3, unit: "cups", name: "halved cherry tomatoes" },
      { qty: 0.75, unit: "cup", name: "finely diced red onion" },
      { qty: 2, unit: "cups", name: "plain 0% Greek yogurt (for tzatziki)" },
      { qty: 2, unit: "tbsp", name: "fresh chopped dill, lemon juice & minced garlic (for tzatziki)" },
      { qty: 1, unit: "cup", name: "crumbled reduced-fat feta cheese" }
    ],
    instructions: [
      "Marinate diced chicken breast in lemon juice, oregano, garlic, salt, and pepper for 20 minutes, then pan-sear or air-fry at 400°F for 10–12 minutes until golden.",
      "Make tzatziki: grate 1/2 cup cucumber, squeeze dry in a paper towel, and mix with the 2 cups Greek yogurt, dill, lemon juice, garlic, and salt.",
      "Toss remaining diced cucumber, cherry tomatoes, and red onion together for the fresh salad.",
      "Pack chicken and potato together for reheating; keep the cucumber-tomato salad, tzatziki, and feta in cold compartments to top after warming."
    ]
  },

  "filipino-chicken-adobo": {
    title: "Filipino Chicken Adobo & Garlic Cabbage",
    summary: "Savory-tangy soy-vinegar garlic braised chicken paired with cabbage sautéed right in the reduced adobo glaze.",
    yourPortion: "3.5 oz shredded adobo chicken + 1 cup cabbage + 5–6 oz potato",
    yourMacros: "~360–390 kcal, ~32g protein",
    hisPortion: "8 oz adobo chicken + 1.5 cups cabbage + 1 hard-boiled egg + 10–12 oz potato",
    hisMacros: "~780–830 kcal, ~72g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 4.5, unit: "lbs", name: "skinless chicken thighs or breasts (yields ~57.5 oz cooked)" },
      { qty: 0.75, unit: "cup", name: "low-sodium soy sauce" },
      { qty: 0.75, unit: "cup", name: "cane vinegar or white vinegar" },
      { qty: 10, unit: "cloves", name: "garlic, smashed" },
      { qty: 1, unit: "tbsp", name: "whole black peppercorns + 4 bay leaves" },
      { qty: 12.5, unit: "cups", name: "shredded green cabbage" },
      { qty: 5, unit: "large", name: "hard-boiled eggs, peeled (1 per His Portion)" }
    ],
    instructions: [
      "Combine chicken, soy sauce, vinegar, smashed garlic, peppercorns, and bay leaves in a Dutch oven or Instant Pot. Simmer covered for 25 minutes (or Instant Pot 10 minutes high pressure).",
      "Remove chicken and shred; simmer the remaining liquid uncovered for 5–8 minutes until slightly reduced and glossy.",
      "Toss shredded chicken in half the reduced sauce. In a wide skillet, sauté the shredded cabbage with the remaining adobo sauce for 4–5 minutes until tender-crisp.",
      "Assemble 5 containers with 3.5 oz adobo chicken + 1 cup cabbage, and 5 containers with 8 oz adobo chicken + 1.5 cups cabbage + 1 halved hard-boiled egg."
    ]
  },

  "spicy-tuna-melt": {
    title: "Spicy Tuna Melt & Dill Pickle",
    summary: "Budget-friendly Greek yogurt tuna salad with crunchy dill pickles, sriracha, and broiled reduced-fat cheddar.",
    yourPortion: "1/2 cup tuna salad + 1/2 slice cheddar + 5–6 oz potato",
    yourMacros: "~320–350 kcal, ~30g protein",
    hisPortion: "1.5 cans tuna salad + 1.5 slices cheddar + 10–12 oz potato",
    hisMacros: "~680–730 kcal, ~68g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 10, unit: "cans (5 oz each)", name: "chunk light tuna in water, well-drained (2.5 cans for yours, 7.5 cans for his)" },
      { qty: 1.5, unit: "cups", name: "plain nonfat Greek yogurt or whipped cottage cheese" },
      { qty: 3, unit: "tbsp", name: "Dijon mustard" },
      { qty: 1.5, unit: "tbsp", name: "sriracha or hot sauce (optional)" },
      { qty: 1.5, unit: "cups", name: "finely diced dill pickles" },
      { qty: 1.5, unit: "cups", name: "finely diced celery" },
      { qty: 10, unit: "slices", name: "reduced-fat sharp cheddar cheese (0.5 slice/yours, 1.5 slices/his)" }
    ],
    instructions: [
      "Drain all 10 cans of tuna thoroughly and flake into a large mixing bowl.",
      "Stir in Greek yogurt (or whipped cottage cheese), Dijon mustard, sriracha, diced dill pickles, celery, black pepper, and garlic powder until creamy.",
      "Keep the tuna salad chilled in meal-prep containers separate from the potatoes (2.5 cans' worth split across your 5 containers; 7.5 cans' worth split across his 5 containers).",
      "At lunch: reheat the baked potato first, pile on the cold tuna salad, lay the reduced-fat cheddar on top, and broil or air-fry for 2 minutes until bubbly."
    ]
  },

  "cottage-cheese-bacon-egg": {
    title: 'Cottage Cheese "Loaded" Bacon & Egg',
    summary: "Velvety whipped herb cottage cheese loaded with chopped hard-boiled eggs, smoky bacon bits, and green onions.",
    yourPortion: "1/2 cup cottage cheese + 1 hard-boiled egg + 1 tbsp bacon bits + 5–6 oz potato",
    yourMacros: "~340–370 kcal, ~28g protein",
    hisPortion: "1 cup cottage cheese + 3 hard-boiled eggs + 3 tbsp bacon bits + 1/4 cup reduced-fat cheddar + 10–12 oz potato",
    hisMacros: "~760–810 kcal, ~62g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 7.5, unit: "cups (60 oz)", name: "low-fat (2%) cottage cheese (2.5 cups for yours, 5 cups for his)" },
      { qty: 20, unit: "large", name: "hard-boiled eggs, peeled and chopped (5 for yours, 15 for his)" },
      { qty: 1.25, unit: "cups (20 tbsp)", name: "real bacon crumbles or cooked chopped turkey bacon" },
      { qty: 1.25, unit: "cups", name: "reduced-fat shredded cheddar cheese (for His Portions)" },
      { qty: 1.5, unit: "cups", name: "sliced green onions & fresh chives" },
      { qty: 1.5, unit: "tsp", name: "garlic powder & onion powder" }
    ],
    instructions: [
      "Blend the cottage cheese in a food processor or blender with garlic powder, onion powder, and a pinch of salt for 30 seconds until smooth like sour cream.",
      "Fold half the sliced green onions into the whipped cottage cheese and portion into 5 half-cup containers (yours) and 5 one-cup containers (his).",
      "Hard-boil and peel all 20 eggs (Instant Pot 5-5-5 method makes peeling effortless), then roughly chop.",
      "Reheat the baked potato first, then top with the whipped cottage cheese, chopped eggs, bacon bits, cheddar (for him), and remaining green onions."
    ]
  },

  "korean-gochujang-pork": {
    title: "Korean Gochujang Pork & Slaw",
    summary: "Sweet-heat gochujang braised pork loin topped with crunchy sesame cabbage slaw and a jammy egg for him.",
    yourPortion: "3.5 oz gochujang pork + 1 cup slaw + 5–6 oz potato",
    yourMacros: "~360–390 kcal, ~31g protein",
    hisPortion: "8 oz gochujang pork + 1.5 cups slaw + 1 fried/jammy egg + 10–12 oz potato",
    hisMacros: "~790–840 kcal, ~70g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 4.5, unit: "lbs", name: "lean pork loin or trimmed pork shoulder (yields ~57.5 oz cooked)" },
      { qty: 0.5, unit: "cup", name: "gochujang (Korean chili paste)" },
      { qty: 0.5, unit: "cup", name: "low-sodium soy sauce" },
      { qty: 3, unit: "tbsp", name: "rice vinegar + 2 tbsp honey or brown sugar" },
      { qty: 6, unit: "cloves", name: "garlic, minced + 1 tbsp grated fresh ginger" },
      { qty: 12.5, unit: "cups", name: "coleslaw mix (shredded green & purple cabbage + carrots)" },
      { qty: 2, unit: "tbsp", name: "toasted sesame seeds + 1 tsp toasted sesame oil" },
      { qty: 5, unit: "large", name: "eggs, jammy-boiled (6.5 min) or fried (1 per His Portion)" }
    ],
    instructions: [
      "Whisk gochujang, soy sauce, rice vinegar, honey, garlic, ginger, and 1/2 cup water.",
      "Cook pork chunks with the sauce in an Instant Pot for 35 minutes high pressure (10 min natural release) or slow cooker on Low 6–7 hours. Shred and toss in the cooking glaze.",
      "Toss coleslaw mix with rice vinegar, a few drops of sesame oil, and toasted sesame seeds.",
      "Pack 5 containers with 3.5 oz pork, and 5 containers with 8 oz pork + 1 jammy egg. Keep slaw cold on the side until after reheating."
    ]
  },

  "lentil-turkey-sloppy-joe": {
    title: "Lentil & Ground Turkey Sloppy Joe",
    summary: "Budget-stretching 50/50 blend of lean ground turkey and brown lentils in tangy tomato-Worcestershire sauce.",
    yourPortion: "1/2 cup turkey-lentil mix + 2 tbsp Greek yogurt + 5–6 oz potato",
    yourMacros: "~340–370 kcal, ~27g protein",
    hisPortion: "1.5 cups turkey-lentil mix + 1/4 cup reduced-fat cheddar + 2 tbsp Greek yogurt + 10–12 oz potato",
    hisMacros: "~760–810 kcal, ~60g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 2.5, unit: "lbs", name: "93/7 lean ground turkey" },
      { qty: 2, unit: "cups", name: "dry brown or green lentils, rinsed (yields ~5 cups cooked)" },
      { qty: 1, unit: "large", name: "yellow onion & 1 green bell pepper, finely diced" },
      { qty: 2, unit: "cans (15 oz each)", name: "tomato sauce" },
      { qty: 3, unit: "tbsp", name: "Worcestershire sauce + 2 tbsp yellow mustard + 1 tbsp apple cider vinegar" },
      { qty: 1.25, unit: "cups", name: "reduced-fat cheddar cheese (for His Portions)" },
      { qty: 1.25, unit: "cups", name: "plain nonfat Greek yogurt" }
    ],
    instructions: [
      "Simmer rinsed lentils in 4.5 cups water for 20 minutes until tender, then drain.",
      "Meanwhile, brown the ground turkey with diced onion and bell pepper in a large pot; drain any excess liquid.",
      "Fold the cooked lentils into the turkey along with tomato sauce, Worcestershire, mustard, apple cider vinegar, garlic powder, and salt. Simmer 10 minutes until thick.",
      "Portion 1/2 cup per container for Your 5 lunches, and 1.5 cups + 1/4 cup cheddar per container for His 5 lunches. Top with Greek yogurt after reheating."
    ]
  },

  "bbq-chicken-pinto": {
    title: "BBQ Chicken & Pinto Bean",
    summary: "Smoky shredded BBQ chicken stretched with budget pinto beans and topped with creamy Greek yogurt coleslaw.",
    yourPortion: "3 oz BBQ chicken + 1/4 cup pinto beans + 1/2 cup yogurt slaw + 5–6 oz potato",
    yourMacros: "~360–390 kcal, ~32g protein",
    hisPortion: "7 oz BBQ chicken + 1/2 cup pinto beans + 1 cup yogurt slaw + 10–12 oz potato",
    hisMacros: "~770–820 kcal, ~70g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 4, unit: "lbs", name: "boneless skinless chicken breast or thighs (yields ~50 oz cooked)" },
      { qty: 1.25, unit: "cups", name: "sugar-free or light BBQ sauce" },
      { qty: 2, unit: "cans (15 oz each)", name: "pinto beans, drained and rinsed" },
      { qty: 7.5, unit: "cups", name: "shredded coleslaw mix" },
      { qty: 1, unit: "cup", name: "plain nonfat Greek yogurt" },
      { qty: 2, unit: "tbsp", name: "apple cider vinegar + 1 tsp Dijon mustard + celery seed" }
    ],
    instructions: [
      "Cook chicken in an Instant Pot (10 min high pressure with 1/2 cup water) or slow cooker, shred, and toss with the BBQ sauce and drained pinto beans.",
      "Whisk Greek yogurt with apple cider vinegar, Dijon mustard, celery seed, salt, and pepper; toss with the coleslaw mix.",
      "Divide into 5 containers with 3 oz BBQ chicken + 1/4 cup pinto beans, and 5 containers with 7 oz BBQ chicken + 1/2 cup pinto beans.",
      "Keep the yogurt slaw in separate cold cups and pile it on top after reheating the potato and BBQ bean mix."
    ]
  },

  "filipino-pork-bistek": {
    title: "Filipino Pork Bistek & Caramelized Onions",
    summary: "Citrus-soy marinated pork loin seared quickly and smothered in sweet caramelized onion rings.",
    yourPortion: "3.5 oz pork + 1/2 cup caramelized onions + 5–6 oz potato",
    yourMacros: "~360–390 kcal, ~32g protein",
    hisPortion: "8 oz pork + 1 cup caramelized onions + 1 fried/hard-boiled egg + 10–12 oz potato",
    hisMacros: "~790–840 kcal, ~72g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 4.5, unit: "lbs", name: "boneless pork loin, thinly sliced against the grain (yields ~57.5 oz cooked)" },
      { qty: 0.75, unit: "cup", name: "low-sodium soy sauce" },
      { qty: 0.5, unit: "cup", name: "calamansi juice or fresh lemon/lime juice" },
      { qty: 8, unit: "cloves", name: "garlic, minced + 1.5 tsp cracked black pepper" },
      { qty: 4, unit: "large", name: "yellow onions, sliced into rings (yields ~7.5 cups caramelized)" },
      { qty: 5, unit: "large", name: "eggs, hard-boiled or fried (1 per His Portion)" }
    ],
    instructions: [
      "Marinate thinly sliced pork loin in soy sauce, citrus juice, minced garlic, and black pepper for 30 minutes.",
      "In a wide skillet over medium heat, cook the onion rings with a splash of water and cooking spray for 15–18 minutes until golden and sweet. Remove and set aside.",
      "Sear the marinated pork slices in batches over high heat for 2 minutes per side; pour remaining marinade into the pan and simmer 2 minutes into a savory pan sauce.",
      "Pack 5 containers with 3.5 oz pork + 1/2 cup caramelized onions, and 5 containers with 8 oz pork + 1 cup caramelized onions + 1 egg."
    ]
  },

  "teriyaki-chicken-slaw": {
    title: "Teriyaki Chicken & Crispy Sesame Slaw",
    summary: "Glossy ginger-garlic soy-honey chicken thighs or breasts paired with crunchy sesame-scallion cabbage slaw.",
    yourPortion: "3.5 oz teriyaki chicken + 1 cup cabbage slaw + 5–6 oz potato",
    yourMacros: "~365–395 kcal, ~32g protein",
    hisPortion: "8 oz teriyaki chicken + 1.5 cups cabbage slaw + 1 hard-boiled egg + 10–12 oz potato",
    hisMacros: "~780–830 kcal, ~72g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 4.5, unit: "lbs", name: "boneless skinless chicken thighs or breasts (yields ~57.5 oz cooked)" },
      { qty: 0.75, unit: "cup", name: "low-sodium soy sauce" },
      { qty: 3, unit: "tbsp", name: "honey + 2 tbsp rice vinegar" },
      { qty: 6, unit: "cloves", name: "garlic, minced + 1.5 tbsp grated fresh ginger" },
      { qty: 1, unit: "tbsp", name: "cornstarch mixed with 2 tbsp cold water (slurry)" },
      { qty: 12.5, unit: "cups", name: "shredded green cabbage slaw + 1 cup sliced green onions" },
      { qty: 2, unit: "tbsp", name: "toasted sesame seeds" },
      { qty: 5, unit: "large", name: "hard-boiled eggs, peeled (1 per His Portion)" }
    ],
    instructions: [
      "Simmer soy sauce, honey, rice vinegar, garlic, ginger, and 1/2 cup water in a saucepan; whisk in cornstarch slurry until glossy.",
      "Cook and shred (or dice) the 4.5 lbs chicken, then toss in the warm teriyaki glaze.",
      "Toss shredded cabbage with green onions, sesame seeds, and a splash of rice vinegar.",
      "Pack 5 containers with 3.5 oz teriyaki chicken, and 5 containers with 8 oz teriyaki chicken + 1 hard-boiled egg. Keep slaw cold until after reheating."
    ]
  },

  "cottage-cheese-spinach-artichoke": {
    title: "Whipped Cottage Cheese Spinach & Artichoke",
    summary: "Creamy garlic-Parmesan whipped cottage cheese baked with spinach and artichokes—plus diced chicken for him.",
    yourPortion: "1/2 cup cottage cheese mix + 1 tbsp Parmesan + 5–6 oz potato",
    yourMacros: "~310–340 kcal, ~26g protein",
    hisPortion: "1 cup cottage cheese mix + 6 oz diced chicken breast + 2 tbsp Parmesan + 10–12 oz potato",
    hisMacros: "~740–790 kcal, ~76g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 6.5, unit: "cups (52 oz)", name: "low-fat (2%) cottage cheese" },
      { qty: 1, unit: "can (14 oz)", name: "artichoke hearts in water, drained and finely chopped" },
      { qty: 6, unit: "cups", name: "fresh baby spinach, wilted and squeezed dry" },
      { qty: 1, unit: "cup", name: "grated Parmesan cheese (divided for mixing & topping)" },
      { qty: 2.5, unit: "lbs", name: "boneless skinless chicken breast, cooked & diced (yields 30 oz for His Portions)" },
      { qty: 2, unit: "tsp", name: "garlic powder & onion powder" }
    ],
    instructions: [
      "Blend the cottage cheese with garlic powder, onion powder, black pepper, and half the Parmesan until completely smooth.",
      "Fold chopped artichoke hearts and well-drained wilted spinach into the whipped cottage cheese.",
      "Divide into 5 half-cup portions (yours) and 5 one-cup portions (his, paired with 6 oz diced chicken breast).",
      "At lunch: spoon over the warm baked potato, sprinkle with remaining Parmesan, and broil or air-fry 2–3 minutes until golden."
    ]
  },

  "honey-garlic-turkey-broccoli": {
    title: "Honey-Garlic Soy Ground Turkey & Broccoli",
    summary: "Quick skillet lean ground turkey coated in sticky honey-garlic-ginger soy sauce with steamed broccoli.",
    yourPortion: "3.5 oz turkey mix + 1 cup broccoli + 5–6 oz potato",
    yourMacros: "~350–380 kcal, ~31g protein",
    hisPortion: "8 oz turkey mix + 1.5 cups broccoli + 1 jammy egg + 10–12 oz potato",
    hisMacros: "~770–820 kcal, ~70g protein",
    ingredients: [
      { qty: 5, unit: "small/med (5–6 oz each)", name: "baked potatoes (for Your Portions)" },
      { qty: 5, unit: "large (10–12 oz each)", name: "baked potatoes (for His Portions)" },
      { qty: 4.5, unit: "lbs", name: "93/7 lean ground turkey (yields ~57.5 oz cooked)" },
      { qty: 0.66, unit: "cup", name: "low-sodium soy sauce" },
      { qty: 3, unit: "tbsp", name: "honey + 1 tbsp rice vinegar" },
      { qty: 8, unit: "cloves", name: "garlic, minced + 1 tbsp grated ginger + 1/2 tsp red pepper flakes" },
      { qty: 12.5, unit: "cups", name: "broccoli florets" },
      { qty: 5, unit: "large", name: "eggs, jammy-boiled (6.5 min) (1 per His Portion)" }
    ],
    instructions: [
      "Brown the 4.5 lbs ground turkey in a large skillet over medium-high heat, breaking it into crumbles.",
      "Whisk soy sauce, honey, rice vinegar, garlic, ginger, and red pepper flakes; pour into the skillet and simmer 4–5 minutes until the sauce glazes the turkey.",
      "Steam the broccoli florets until bright green and tender-crisp.",
      "Assemble 5 containers with 3.5 oz honey-garlic turkey + 1 cup broccoli, and 5 containers with 8 oz honey-garlic turkey + 1.5 cups broccoli + 1 halved jammy egg."
    ]
  }
};
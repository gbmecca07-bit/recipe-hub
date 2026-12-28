const RECIPES = {
  "chili-cabbage": {
    title: 'Chili & Cabbage "Loaded"',
    summary: "Hearty lean beef or turkey chili paired with crisp shredded cabbage, reduced-fat Mexican cheese, and cool Greek yogurt.",
    yourToppingText: "1/2 cup chili + 1 cup shredded cabbage + 2 tbsp cheese + 2 tbsp Greek yogurt",
    yourPotatoMacros: "~370–400 kcal, ~30g protein",
    yourRiceMacros: "~345–375 kcal, ~29g protein",
    hisToppingText: "1 cup chili + 6 oz diced chicken/beef + 1 cup cabbage + 1/4 cup cheese + 1/4 cup Greek yogurt",
    hisPotatoMacros: "~1,005 kcal, ~75g protein",
    hisRiceMacros: "~950 kcal, ~73g protein",
    ingredients: [
      { qty: 2, unit: "lbs", name: "93/7 lean ground turkey or lean ground beef (chili base)" },
      { qty: 30, unit: "oz", name: "boneless skinless chicken breast or extra lean beef (for His 6 oz protein boost)" },
      { qty: 2, unit: "cans (15 oz)", name: "kidney or black beans, drained and rinsed" },
      { qty: 1, unit: "can (28 oz)", name: "crushed tomatoes" },
      { qty: 10, unit: "cups", name: "finely shredded green cabbage or coleslaw mix" },
      { qty: 1.88, unit: "cups", name: "reduced-fat shredded Mexican cheese blend" },
      { qty: 1.88, unit: "cups", name: "plain nonfat Greek yogurt" },
      { qty: 1.5, unit: "tbsp", name: "chili powder" },
      { qty: 2, unit: "tsp", name: "ground cumin" },
      { qty: 1.5, unit: "tsp", name: "garlic powder" },
      { qty: 1, unit: "tsp", name: "smoked paprika" },
      { qty: 1, unit: "tsp", name: "kosher salt" },
      { qty: 0.5, unit: "tsp", name: "black pepper" }
    ],
    instructions: [
      "In a large Dutch oven or Instant Pot, brown the 2 lbs ground meat with chili powder, cumin, garlic powder, smoked paprika, salt, and black pepper. Drain excess fat.",
      "Stir in crushed tomatoes and drained beans; simmer 20–25 minutes until thick. Meanwhile, cook and dice the extra 30 oz chicken or beef for His Portions.",
      "Portion into 10 containers: 5 with 1/2 cup chili + 1 cup raw shredded cabbage, and 5 with 1 cup chili + 6 oz extra meat + 1 cup cabbage.",
      "Store cheese and Greek yogurt separately; add cold on top after reheating."
    ]
  },

  "buffalo-chicken": {
    title: "Buffalo Chicken & Broccoli",
    summary: "Tangy shredded buffalo chicken breast, tender-crisp broccoli florets, and homemade high-protein Greek yogurt ranch.",
    yourToppingText: "3.5 oz buffalo chicken + 1 cup broccoli + 2 tbsp Greek yogurt ranch",
    yourPotatoMacros: "~385–415 kcal, ~35g protein",
    yourRiceMacros: "~360–390 kcal, ~34g protein",
    hisToppingText: "8 oz buffalo chicken + 1.5 cups broccoli + 1/3 cup Greek yogurt ranch + 1/4 cup cheese",
    hisPotatoMacros: "~865 kcal, ~80g protein",
    hisRiceMacros: "~810 kcal, ~78g protein",
    ingredients: [
      { qty: 4.5, unit: "lbs", name: "boneless skinless chicken breast (yields ~57.5 oz cooked)" },
      { qty: 1, unit: "cup", name: "Frank's RedHot or Buffalo wing sauce" },
      { qty: 12.5, unit: "cups", name: "broccoli florets" },
      { qty: 2.3, unit: "cups", name: "plain 0% Greek yogurt" },
      { qty: 2.5, unit: "tbsp", name: "dry ranch seasoning mix" },
      { qty: 1.25, unit: "cups", name: "reduced-fat cheddar or crumbled blue cheese (for His Portions)" },
      { qty: 1, unit: "tsp", name: "garlic powder" },
      { qty: 0.5, unit: "tsp", name: "kosher salt" },
      { qty: 0.5, unit: "tsp", name: "black pepper" }
    ],
    instructions: [
      "Cook chicken breasts in an Instant Pot (10 min high pressure with 1 cup broth, 5 min natural release) or simmer until 165°F, then shred.",
      "Toss warm shredded chicken with Buffalo sauce, garlic powder, salt, and pepper.",
      "Whisk 0% Greek yogurt with dry ranch seasoning and 2–3 tbsp water until drizzle-able.",
      "Steam or roast broccoli florets until bright green and tender-crisp. Pack ranch cups separately."
    ]
  },

  "black-beans-spinach": {
    title: "Savory Black Beans & Spinach",
    summary: "Cumin-lime black beans with wilted baby spinach, fresh pico de gallo, and grilled chicken boost for him.",
    yourToppingText: "1/2 cup black bean & spinach mix + 1/4 cup salsa + 2 tbsp Greek yogurt",
    yourPotatoMacros: "~330–360 kcal, ~18g protein",
    yourRiceMacros: "~305–335 kcal, ~17g protein",
    hisToppingText: "1 cup black bean & spinach mix + 6 oz grilled chicken + 1/4 cup salsa + 1/4 cup Greek yogurt + 1/4 cup cheese",
    hisPotatoMacros: "~750–800 kcal, ~55g protein",
    hisRiceMacros: "~695–745 kcal, ~53g protein",
    ingredients: [
      { qty: 4, unit: "cans (15 oz)", name: "black beans, drained and rinsed" },
      { qty: 8, unit: "cups", name: "fresh baby spinach" },
      { qty: 2.5, unit: "lbs", name: "boneless skinless chicken breast (yields 30 oz cooked for His Portions)" },
      { qty: 2.5, unit: "cups", name: "salsa or fresh pico de gallo" },
      { qty: 1.88, unit: "cups", name: "plain nonfat Greek yogurt" },
      { qty: 1.25, unit: "cups", name: "reduced-fat Mexican cheese (for His Portions)" },
      { qty: 2, unit: "tsp", name: "ground cumin" },
      { qty: 1.5, unit: "tsp", name: "garlic powder" },
      { qty: 2, unit: "tbsp", name: "fresh lime juice" },
      { qty: 1, unit: "tsp", name: "kosher salt" }
    ],
    instructions: [
      "Season chicken breasts with salt and half the garlic powder; grill or pan-sear until 165°F, then dice into 6 oz portions for His 5 lunches.",
      "Simmer drained black beans with 1/2 cup water, cumin, remaining garlic powder, salt, and lime juice for 8–10 minutes.",
      "Fold fresh baby spinach into the hot beans until completely wilted.",
      "Divide into 5 containers (1/2 cup bean-spinach) and 5 containers (1 cup bean-spinach + 6 oz chicken + 1/4 cup cheese). Keep salsa and yogurt separate."
    ]
  },

  "shepherds-pie": {
    title: "Shepherd's Pie",
    summary: "Savory lean ground turkey simmered with Worcestershire, tomato paste, thyme, and mixed vegetables.",
    yourToppingText: "3 oz turkey mix + 1 tbsp light gravy or low-fat cheddar",
    yourPotatoMacros: "~340–370 kcal, ~30g protein",
    yourRiceMacros: "~315–345 kcal, ~29g protein",
    hisToppingText: "7 oz turkey mix + 2 tbsp light gravy or cheddar",
    hisPotatoMacros: "~720–780 kcal, ~55g protein",
    hisRiceMacros: "~665–725 kcal, ~53g protein",
    ingredients: [
      { qty: 4, unit: "lbs", name: "93/7 or 99% lean ground turkey (yields ~50 oz cooked)" },
      { qty: 1, unit: "large", name: "yellow onion, finely diced" },
      { qty: 4, unit: "cloves", name: "garlic, minced" },
      { qty: 4, unit: "cups", name: "frozen peas, carrots & green beans mix" },
      { qty: 1.5, unit: "cups", name: "low-sodium beef broth" },
      { qty: 3, unit: "tbsp", name: "tomato paste" },
      { qty: 2, unit: "tbsp", name: "Worcestershire sauce" },
      { qty: 1, unit: "tsp", name: "dried thyme" },
      { qty: 1, unit: "tsp", name: "kosher salt" },
      { qty: 0.5, unit: "tsp", name: "black pepper" },
      { qty: 1, unit: "cup", name: "reduced-fat cheddar or prepared light brown gravy" }
    ],
    instructions: [
      "Sauté diced onion and garlic in a large skillet for 3 minutes, then add ground turkey and brown.",
      "Stir in tomato paste, Worcestershire sauce, dried thyme, salt, and black pepper; cook 1 minute.",
      "Pour in beef broth and frozen mixed veggies; simmer uncovered 10–12 minutes until thick.",
      "Portion 3 oz for Your 5 lunches and 7 oz for His 5 lunches. Top with gravy or cheese when reheating."
    ]
  },

  "philly-cheesesteak": {
    title: "Philly Cheesesteak",
    summary: "Tender seared sirloin strips with caramelized peppers, onions, mushrooms, and melted reduced-fat Provolone.",
    yourToppingText: "3 oz steak + 1 cup sautéed veggies + 1 slice reduced-fat Provolone",
    yourPotatoMacros: "~350–380 kcal, ~28g protein",
    yourRiceMacros: "~325–355 kcal, ~27g protein",
    hisToppingText: "6.5 oz steak + 1.5 cups sautéed veggies + 2 slices Provolone",
    hisPotatoMacros: "~750–800 kcal, ~55g protein",
    hisRiceMacros: "~695–745 kcal, ~53g protein",
    ingredients: [
      { qty: 4, unit: "lbs", name: "top sirloin steak or lean shaved beef (yields ~47.5 oz cooked)" },
      { qty: 4, unit: "large", name: "green bell peppers, thinly sliced" },
      { qty: 2, unit: "large", name: "yellow onions, thinly sliced" },
      { qty: 16, unit: "oz", name: "cremini or white button mushrooms, sliced" },
      { qty: 15, unit: "slices", name: "reduced-fat Provolone cheese (1/yours, 2/his)" },
      { qty: 1.5, unit: "tbsp", name: "Worcestershire sauce" },
      { qty: 1.5, unit: "tsp", name: "garlic powder" },
      { qty: 1, unit: "tsp", name: "kosher salt" },
      { qty: 1, unit: "tsp", name: "black pepper" }
    ],
    instructions: [
      "Sauté sliced peppers, onions, and mushrooms with cooking spray and half the salt and pepper for 10–12 minutes until tender.",
      "Season sirloin strips with garlic powder, remaining salt, pepper, and Worcestershire; sear over high heat 2–3 minutes.",
      "Divide into 5 containers (3 oz steak + 1 cup veggies + 1 slice Provolone) and 5 containers (6.5 oz steak + 1.5 cups veggies + 2 slices Provolone)."
    ]
  },

  "broccoli-cheddar-chicken": {
    title: "Creamy Broccoli & Cheddar Chicken",
    summary: "High-protein Greek yogurt sharp cheddar sauce poured over tender chicken breast and steamed broccoli.",
    yourToppingText: "3.5 oz chicken + 2 cups broccoli + 3 tbsp Greek yogurt cheese sauce",
    yourPotatoMacros: "~330–360 kcal, ~35g protein",
    yourRiceMacros: "~305–335 kcal, ~34g protein",
    hisToppingText: "7 oz chicken + 2 cups broccoli + 1/3 cup sauce + extra cheese",
    hisPotatoMacros: "~700–760 kcal, ~65g protein",
    hisRiceMacros: "~645–705 kcal, ~63g protein",
    ingredients: [
      { qty: 4.25, unit: "lbs", name: "boneless skinless chicken breast (yields ~52.5 oz cooked)" },
      { qty: 20, unit: "cups", name: "broccoli florets" },
      { qty: 1.75, unit: "cups", name: "plain 0% Greek yogurt" },
      { qty: 2, unit: "cups", name: "reduced-fat sharp cheddar (1.5 cups sauce, 0.5 cup extra for his)" },
      { qty: 0.75, unit: "cup", name: "low-sodium chicken broth" },
      { qty: 1, unit: "tsp", name: "garlic powder" },
      { qty: 0.5, unit: "tsp", name: "dry mustard powder" },
      { qty: 0.75, unit: "tsp", name: "kosher salt" },
      { qty: 0.5, unit: "tsp", name: "black pepper" }
    ],
    instructions: [
      "Cook chicken breasts until 165°F, then dice or shred.",
      "Steam broccoli florets until tender-crisp.",
      "Warm chicken broth over LOW heat and melt in 1.5 cups cheddar. Remove from heat and whisk in Greek yogurt, garlic powder, mustard powder, salt, and pepper.",
      "Pack 5 containers (3.5 oz chicken + 2 cups broccoli + 3 tbsp sauce) and 5 containers (7 oz chicken + 2 cups broccoli + 1/3 cup sauce + extra cheddar)."
    ]
  },

  "pulled-pork-carnitas": {
    title: "Pulled Pork Carnitas & Fajita Veggies",
    summary: "Citrus-oregano shredded lean pork loin piled with charred fajita peppers, onions, red cabbage, and pico de gallo.",
    yourToppingText: "3.5 oz pork + 1 cup fajita veggies + pico de gallo + 2 tbsp Greek yogurt",
    yourPotatoMacros: "~350–380 kcal, ~32g protein",
    yourRiceMacros: "~325–355 kcal, ~31g protein",
    hisToppingText: "7.5 oz pork + 1.5 cups fajita veggies + pico de gallo + 1/4 cup Greek yogurt",
    hisPotatoMacros: "~730–790 kcal, ~60g protein",
    hisRiceMacros: "~675–735 kcal, ~58g protein",
    ingredients: [
      { qty: 4.5, unit: "lbs", name: "lean pork loin roast, trimmed (yields ~55 oz cooked)" },
      { qty: 0.25, unit: "cup", name: "fresh lime juice" },
      { qty: 0.25, unit: "cup", name: "orange juice" },
      { qty: 2, unit: "tsp", name: "ground cumin" },
      { qty: 2, unit: "tsp", name: "Mexican oregano" },
      { qty: 1.5, unit: "tsp", name: "garlic powder" },
      { qty: 1, unit: "tsp", name: "smoked paprika" },
      { qty: 1.5, unit: "tsp", name: "kosher salt" },
      { qty: 4, unit: "large", name: "bell peppers (mixed colors), sliced" },
      { qty: 2, unit: "large", name: "red or yellow onions, sliced" },
      { qty: 4, unit: "cups", name: "shredded red cabbage" },
      { qty: 2.5, unit: "cups", name: "fresh pico de gallo" },
      { qty: 1.88, unit: "cups", name: "plain nonfat Greek yogurt" }
    ],
    instructions: [
      "Cut pork loin into chunks, rub with cumin, oregano, garlic powder, smoked paprika, and salt.",
      "Cook in an Instant Pot with lime juice, orange juice, and 1/2 cup water for 35 min high pressure (10 min natural release). Shred.",
      "Sauté sliced bell peppers, onions, and red cabbage over high heat until blistered.",
      "Assemble 5 containers (3.5 oz pork + 1 cup veggies) and 5 containers (7.5 oz pork + 1.5 cups veggies). Pack pico and Greek yogurt separately."
    ]
  },

  "greek-gyro-chicken": {
    title: "Greek Gyro Chicken",
    summary: "Lemon-oregano chicken breast with crisp cucumber-tomato salad, homemade dill tzatziki, and light feta.",
    yourToppingText: "3 oz Greek chicken + 1/2 cup cucumber/tomato + 2 tbsp tzatziki + 1 tbsp light feta",
    yourPotatoMacros: "~380–410 kcal, ~32g protein",
    yourRiceMacros: "~355–385 kcal, ~31g protein",
    hisToppingText: "7 oz Greek chicken + 1 cup cucumber/tomato + 1/4 cup tzatziki + 2 tbsp light feta",
    hisPotatoMacros: "~750–810 kcal, ~60g protein",
    hisRiceMacros: "~695–755 kcal, ~58g protein",
    ingredients: [
      { qty: 4, unit: "lbs", name: "boneless skinless chicken breast, diced (yields ~50 oz cooked)" },
      { qty: 1, unit: "tbsp", name: "dried oregano" },
      { qty: 1.5, unit: "tsp", name: "garlic powder" },
      { qty: 3, unit: "tbsp", name: "fresh lemon juice (divided for chicken & tzatziki)" },
      { qty: 1, unit: "tbsp", name: "olive oil" },
      { qty: 1, unit: "tsp", name: "kosher salt" },
      { qty: 0.5, unit: "tsp", name: "black pepper" },
      { qty: 4, unit: "cups", name: "diced English cucumber" },
      { qty: 3, unit: "cups", name: "halved cherry tomatoes" },
      { qty: 0.75, unit: "cup", name: "finely diced red onion" },
      { qty: 2, unit: "cups", name: "plain 0% Greek yogurt (for tzatziki)" },
      { qty: 2, unit: "tbsp", name: "fresh chopped dill" },
      { qty: 2, unit: "cloves", name: "garlic, finely minced (for tzatziki)" },
      { qty: 1, unit: "cup", name: "crumbled reduced-fat feta cheese" }
    ],
    instructions: [
      "Marinate diced chicken in oregano, garlic powder, 2 tbsp lemon juice, olive oil, salt, and pepper for 20 min; pan-sear or air-fry at 400°F for 10–12 min.",
      "Make tzatziki: mix Greek yogurt with dill, minced garlic, remaining 1 tbsp lemon juice, and a pinch of salt.",
      "Toss cucumber, cherry tomatoes, and red onion together. Pack salad, tzatziki, and feta in cold containers."
    ]
  },

  "filipino-chicken-adobo": {
    title: "Filipino Chicken Adobo & Garlic Cabbage",
    summary: "Savory-tangy soy-vinegar garlic braised chicken paired with cabbage sautéed in the reduced adobo glaze.",
    yourToppingText: "3.5 oz adobo chicken + 1 cup cabbage",
    yourPotatoMacros: "~360–390 kcal, ~32g protein",
    yourRiceMacros: "~335–365 kcal, ~31g protein",
    hisToppingText: "8 oz adobo chicken + 1.5 cups cabbage + 1 hard-boiled egg",
    hisPotatoMacros: "~780–830 kcal, ~72g protein",
    hisRiceMacros: "~725–775 kcal, ~70g protein",
    ingredients: [
      { qty: 4.5, unit: "lbs", name: "skinless chicken thighs or breasts (yields ~57.5 oz cooked)" },
      { qty: 0.75, unit: "cup", name: "low-sodium soy sauce" },
      { qty: 0.75, unit: "cup", name: "cane vinegar or white vinegar" },
      { qty: 10, unit: "cloves", name: "garlic, smashed" },
      { qty: 1, unit: "tbsp", name: "whole black peppercorns" },
      { qty: 4, unit: "leaves", name: "dried bay leaves" },
      { qty: 12.5, unit: "cups", name: "shredded green cabbage" },
      { qty: 5, unit: "large", name: "hard-boiled eggs, peeled (1 per His Portion)" }
    ],
    instructions: [
      "Simmer chicken, soy sauce, vinegar, garlic, peppercorns, and bay leaves covered for 25 min (or Instant Pot 10 min high pressure).",
      "Remove and shred chicken; simmer liquid uncovered 5–8 min to reduce. Toss chicken in half the glaze.",
      "Sauté shredded cabbage in the remaining adobo sauce 4–5 min until tender-crisp. Pack eggs in His 5 containers."
    ]
  },

  "spicy-tuna-melt": {
    title: "Spicy Tuna Melt & Dill Pickle",
    summary: "Budget-friendly Greek yogurt tuna salad with crunchy dill pickles, sriracha, and broiled reduced-fat cheddar.",
    yourToppingText: "1/2 cup tuna salad + 1/2 slice cheddar",
    yourPotatoMacros: "~320–350 kcal, ~30g protein",
    yourRiceMacros: "~295–325 kcal, ~29g protein",
    hisToppingText: "1.5 cans tuna salad + 1.5 slices cheddar",
    hisPotatoMacros: "~680–730 kcal, ~68g protein",
    hisRiceMacros: "~625–675 kcal, ~66g protein",
    ingredients: [
      { qty: 10, unit: "cans (5 oz)", name: "chunk light tuna in water, drained" },
      { qty: 1.5, unit: "cups", name: "plain nonfat Greek yogurt or whipped cottage cheese" },
      { qty: 3, unit: "tbsp", name: "Dijon mustard" },
      { qty: 1.5, unit: "tbsp", name: "sriracha or hot sauce" },
      { qty: 1.5, unit: "cups", name: "finely diced dill pickles" },
      { qty: 1.5, unit: "cups", name: "finely diced celery" },
      { qty: 1, unit: "tsp", name: "garlic powder" },
      { qty: 0.5, unit: "tsp", name: "black pepper" },
      { qty: 10, unit: "slices", name: "reduced-fat sharp cheddar cheese (0.5/yours, 1.5/his)" }
    ],
    instructions: [
      "Drain all tuna well and mix with Greek yogurt, Dijon, sriracha, pickles, celery, garlic powder, and black pepper.",
      "Store tuna salad chilled separately. Reheat your base, pile on tuna and cheddar, and broil/air-fry 2 min until melted."
    ]
  },

  "cottage-cheese-bacon-egg": {
    title: 'Cottage Cheese "Loaded" Bacon & Egg',
    summary: "Velvety whipped herb cottage cheese loaded with chopped hard-boiled eggs, smoky bacon bits, and green onions.",
    yourToppingText: "1/2 cup cottage cheese + 1 hard-boiled egg + 1 tbsp bacon bits",
    yourPotatoMacros: "~340–370 kcal, ~28g protein",
    yourRiceMacros: "~315–345 kcal, ~27g protein",
    hisToppingText: "1 cup cottage cheese + 3 hard-boiled eggs + 3 tbsp bacon bits + 1/4 cup cheddar",
    hisPotatoMacros: "~760–810 kcal, ~62g protein",
    hisRiceMacros: "~705–755 kcal, ~60g protein",
    ingredients: [
      { qty: 7.5, unit: "cups", name: "low-fat (2%) cottage cheese" },
      { qty: 20, unit: "large", name: "hard-boiled eggs, peeled and chopped" },
      { qty: 1.25, unit: "cups", name: "real bacon crumbles or chopped turkey bacon" },
      { qty: 1.25, unit: "cups", name: "reduced-fat shredded cheddar (for His Portions)" },
      { qty: 1, unit: "cup", name: "sliced green onions" },
      { qty: 0.5, unit: "cup", name: "chopped fresh chives" },
      { qty: 1, unit: "tsp", name: "garlic powder" },
      { qty: 0.75, unit: "tsp", name: "onion powder" },
      { qty: 0.5, unit: "tsp", name: "black pepper" }
    ],
    instructions: [
      "Blend cottage cheese with garlic powder, onion powder, and black pepper until smooth like sour cream.",
      "Fold in half the green onions and chives. Divide into 5 half-cup (yours) and 5 one-cup (his) containers.",
      "Top warmed potato or rice with chilled whipped cottage cheese, eggs, bacon bits, cheddar (for him), and remaining green onions."
    ]
  },

  "korean-gochujang-pork": {
    title: "Korean Gochujang Pork & Slaw",
    summary: "Sweet-heat gochujang braised pork loin topped with crunchy sesame cabbage slaw and a jammy egg for him.",
    yourToppingText: "3.5 oz gochujang pork + 1 cup slaw",
    yourPotatoMacros: "~360–390 kcal, ~31g protein",
    yourRiceMacros: "~335–365 kcal, ~30g protein",
    hisToppingText: "8 oz gochujang pork + 1.5 cups slaw + 1 jammy egg",
    hisPotatoMacros: "~790–840 kcal, ~70g protein",
    hisRiceMacros: "~735–785 kcal, ~68g protein",
    ingredients: [
      { qty: 4.5, unit: "lbs", name: "lean pork loin or trimmed pork shoulder" },
      { qty: 0.5, unit: "cup", name: "gochujang (Korean chili paste)" },
      { qty: 0.5, unit: "cup", name: "low-sodium soy sauce" },
      { qty: 3, unit: "tbsp", name: "rice vinegar (for pork sauce)" },
      { qty: 3.5, unit: "tbsp", name: "rice vinegar (for coleslaw dressing)" },
      { qty: 2, unit: "tbsp", name: "honey or brown sugar" },
      { qty: 6, unit: "cloves", name: "garlic, minced" },
      { qty: 1, unit: "tbsp", name: "grated fresh ginger" },
      { qty: 12.5, unit: "cups", name: "coleslaw mix (~2 standard 14–16 oz bags)" },
      { qty: 2, unit: "tbsp", name: "toasted sesame seeds" },
      { qty: 1, unit: "tsp", name: "toasted sesame oil" },
      { qty: 5, unit: "large", name: "eggs, jammy-boiled 6.5 min (1 per His Portion)" }
    ],
    instructions: [
      "Whisk gochujang, soy sauce, 3 tbsp rice vinegar, honey, garlic, ginger, and 1/2 cup water.",
      "Cook pork chunks with sauce in an Instant Pot 35 min high pressure (10 min natural release). Shred and toss in glaze.",
      "Keep coleslaw dry during prep; right before eating drizzle ~1 tsp rice vinegar per serving plus a drop of sesame oil and toasted sesame seeds."
    ]
  },

  "lentil-turkey-sloppy-joe": {
    title: "Lentil & Ground Turkey Sloppy Joe",
    summary: "Budget-stretching 50/50 blend of lean ground turkey and brown lentils in tangy tomato-Worcestershire sauce.",
    yourToppingText: "1/2 cup turkey-lentil mix + 2 tbsp Greek yogurt",
    yourPotatoMacros: "~340–370 kcal, ~27g protein",
    yourRiceMacros: "~315–345 kcal, ~26g protein",
    hisToppingText: "1.5 cups turkey-lentil mix + 1/4 cup reduced-fat cheddar + 2 tbsp Greek yogurt",
    hisPotatoMacros: "~760–810 kcal, ~60g protein",
    hisRiceMacros: "~705–755 kcal, ~58g protein",
    ingredients: [
      { qty: 2.5, unit: "lbs", name: "93/7 lean ground turkey" },
      { qty: 2, unit: "cups", name: "dry brown or green lentils, rinsed" },
      { qty: 1, unit: "large", name: "yellow onion, finely diced" },
      { qty: 1, unit: "large", name: "green bell pepper, finely diced" },
      { qty: 2, unit: "cans (15 oz)", name: "tomato sauce" },
      { qty: 3, unit: "tbsp", name: "Worcestershire sauce" },
      { qty: 2, unit: "tbsp", name: "yellow mustard" },
      { qty: 1, unit: "tbsp", name: "apple cider vinegar" },
      { qty: 1.5, unit: "tsp", name: "garlic powder" },
      { qty: 1, unit: "tsp", name: "kosher salt" },
      { qty: 1.25, unit: "cups", name: "reduced-fat cheddar (for His Portions)" },
      { qty: 1.25, unit: "cups", name: "plain nonfat Greek yogurt" }
    ],
    instructions: [
      "Simmer rinsed lentils in 4.5 cups water for 20 min until tender; drain.",
      "Brown ground turkey with onion and bell pepper. Fold in lentils, tomato sauce, Worcestershire, mustard, vinegar, garlic powder, and salt; simmer 10 min.",
      "Portion 1/2 cup for yours and 1.5 cups + cheddar for his; top with Greek yogurt after reheating."
    ]
  },

  "bbq-chicken-pinto": {
    title: "BBQ Chicken & Pinto Bean",
    summary: "Smoky shredded BBQ chicken stretched with budget pinto beans and topped with creamy Greek yogurt coleslaw.",
    yourToppingText: "3 oz BBQ chicken + 1/4 cup pinto beans + 1/2 cup yogurt slaw",
    yourPotatoMacros: "~360–390 kcal, ~32g protein",
    yourRiceMacros: "~335–365 kcal, ~31g protein",
    hisToppingText: "7 oz BBQ chicken + 1/2 cup pinto beans + 1 cup yogurt slaw",
    hisPotatoMacros: "~770–820 kcal, ~70g protein",
    hisRiceMacros: "~715–765 kcal, ~68g protein",
    ingredients: [
      { qty: 4, unit: "lbs", name: "boneless skinless chicken breast or thighs" },
      { qty: 1.25, unit: "cups", name: "sugar-free or light BBQ sauce" },
      { qty: 2, unit: "cans (15 oz)", name: "pinto beans, drained and rinsed" },
      { qty: 7.5, unit: "cups", name: "shredded coleslaw mix" },
      { qty: 1, unit: "cup", name: "plain nonfat Greek yogurt" },
      { qty: 2, unit: "tbsp", name: "apple cider vinegar" },
      { qty: 1, unit: "tsp", name: "Dijon mustard" },
      { qty: 0.5, unit: "tsp", name: "celery seed" },
      { qty: 0.5, unit: "tsp", name: "kosher salt" }
    ],
    instructions: [
      "Cook and shred chicken, then toss with BBQ sauce and drained pinto beans.",
      "Whisk Greek yogurt, apple cider vinegar, Dijon, celery seed, and salt; toss with coleslaw mix right before serving."
    ]
  },

  "filipino-pork-bistek": {
    title: "Filipino Pork Bistek & Caramelized Onions",
    summary: "Citrus-soy marinated pork loin seared quickly and smothered in sweet caramelized onion rings.",
    yourToppingText: "3.5 oz pork + 1/2 cup caramelized onions",
    yourPotatoMacros: "~360–390 kcal, ~32g protein",
    yourRiceMacros: "~335–365 kcal, ~31g protein",
    hisToppingText: "8 oz pork + 1 cup caramelized onions + 1 egg",
    hisPotatoMacros: "~790–840 kcal, ~72g protein",
    hisRiceMacros: "~735–785 kcal, ~70g protein",
    ingredients: [
      { qty: 4.5, unit: "lbs", name: "boneless pork loin, thinly sliced" },
      { qty: 0.75, unit: "cup", name: "low-sodium soy sauce" },
      { qty: 0.5, unit: "cup", name: "calamansi juice or fresh lemon/lime juice" },
      { qty: 8, unit: "cloves", name: "garlic, minced" },
      { qty: 1.5, unit: "tsp", name: "cracked black pepper" },
      { qty: 4, unit: "large", name: "yellow onions, sliced into rings" },
      { qty: 5, unit: "large", name: "eggs, hard-boiled or fried (1 per His Portion)" }
    ],
    instructions: [
      "Marinate sliced pork in soy sauce, citrus juice, minced garlic, and cracked black pepper for 30 min.",
      "Caramelize onion rings in a skillet with cooking spray and a splash of water for 15–18 min. Remove.",
      "Sear pork slices 2 min per side; reduce remaining marinade into a savory pan sauce and drizzle over pork and onions."
    ]
  },

  "teriyaki-chicken-slaw": {
    title: "Teriyaki Chicken & Crispy Sesame Slaw",
    summary: "Glossy ginger-garlic soy-honey chicken thighs or breasts paired with crunchy sesame-scallion cabbage slaw.",
    yourToppingText: "3.5 oz teriyaki chicken + 1 cup cabbage slaw",
    yourPotatoMacros: "~365–395 kcal, ~32g protein",
    yourRiceMacros: "~340–370 kcal, ~31g protein",
    hisToppingText: "8 oz teriyaki chicken + 1.5 cups cabbage slaw + 1 hard-boiled egg",
    hisPotatoMacros: "~780–830 kcal, ~72g protein",
    hisRiceMacros: "~725–775 kcal, ~70g protein",
    ingredients: [
      { qty: 4.5, unit: "lbs", name: "boneless skinless chicken thighs or breasts" },
      { qty: 0.75, unit: "cup", name: "low-sodium soy sauce" },
      { qty: 3, unit: "tbsp", name: "honey" },
      { qty: 2, unit: "tbsp", name: "rice vinegar" },
      { qty: 6, unit: "cloves", name: "garlic, minced" },
      { qty: 1.5, unit: "tbsp", name: "grated fresh ginger" },
      { qty: 1, unit: "tbsp", name: "cornstarch (slurried in 2 tbsp cold water)" },
      { qty: 12.5, unit: "cups", name: "shredded green cabbage slaw" },
      { qty: 1, unit: "cup", name: "sliced green onions" },
      { qty: 2, unit: "tbsp", name: "toasted sesame seeds" },
      { qty: 5, unit: "large", name: "hard-boiled eggs (1 per His Portion)" }
    ],
    instructions: [
      "Simmer soy sauce, honey, rice vinegar, garlic, ginger, and 1/2 cup water; thicken with cornstarch slurry.",
      "Cook and shred chicken, then toss in the glossy teriyaki sauce. Pack slaw cold until after reheating."
    ]
  },

  "cottage-cheese-spinach-artichoke": {
    title: "Whipped Cottage Cheese Spinach & Artichoke",
    summary: "Creamy garlic-Parmesan whipped cottage cheese baked with spinach and artichokes—plus diced chicken for him.",
    yourToppingText: "1/2 cup cottage cheese mix + 1 tbsp Parmesan",
    yourPotatoMacros: "~310–340 kcal, ~26g protein",
    yourRiceMacros: "~285–315 kcal, ~25g protein",
    hisToppingText: "1 cup cottage cheese mix + 6 oz diced chicken + 2 tbsp Parmesan",
    hisPotatoMacros: "~740–790 kcal, ~76g protein",
    hisRiceMacros: "~685–735 kcal, ~74g protein",
    ingredients: [
      { qty: 6.5, unit: "cups", name: "low-fat (2%) cottage cheese" },
      { qty: 1, unit: "can (14 oz)", name: "artichoke hearts in water, drained and chopped" },
      { qty: 6, unit: "cups", name: "fresh baby spinach, wilted and squeezed dry" },
      { qty: 1, unit: "cup", name: "grated Parmesan cheese (divided)" },
      { qty: 2.5, unit: "lbs", name: "boneless skinless chicken breast (yields 30 oz cooked for His Portions)" },
      { qty: 1.5, unit: "tsp", name: "garlic powder" },
      { qty: 0.75, unit: "tsp", name: "onion powder" },
      { qty: 0.5, unit: "tsp", name: "black pepper" }
    ],
    instructions: [
      "Blend cottage cheese with garlic powder, onion powder, black pepper, and half the Parmesan until smooth.",
      "Fold in chopped artichokes and wilted spinach. Broil/air-fry over warm base with remaining Parmesan 2–3 min."
    ]
  },

  "honey-garlic-turkey-broccoli": {
    title: "Honey-Garlic Soy Ground Turkey & Broccoli",
    summary: "Quick skillet lean ground turkey coated in sticky honey-garlic-ginger soy sauce with steamed broccoli.",
    yourToppingText: "3.5 oz turkey mix + 1 cup broccoli",
    yourPotatoMacros: "~350–380 kcal, ~31g protein",
    yourRiceMacros: "~325–355 kcal, ~30g protein",
    hisToppingText: "8 oz turkey mix + 1.5 cups broccoli + 1 jammy egg",
    hisPotatoMacros: "~770–820 kcal, ~70g protein",
    hisRiceMacros: "~715–765 kcal, ~68g protein",
    ingredients: [
      { qty: 4.5, unit: "lbs", name: "93/7 lean ground turkey" },
      { qty: 0.66, unit: "cup", name: "low-sodium soy sauce" },
      { qty: 3, unit: "tbsp", name: "honey" },
      { qty: 1, unit: "tbsp", name: "rice vinegar" },
      { qty: 8, unit: "cloves", name: "garlic, minced" },
      { qty: 1, unit: "tbsp", name: "grated fresh ginger" },
      { qty: 0.5, unit: "tsp", name: "crushed red pepper flakes" },
      { qty: 12.5, unit: "cups", name: "broccoli florets" },
      { qty: 5, unit: "large", name: "eggs, jammy-boiled 6.5 min (1 per His Portion)" }
    ],
    instructions: [
      "Brown ground turkey in a wide skillet; pour in whisked soy sauce, honey, rice vinegar, garlic, ginger, and red pepper flakes.",
      "Simmer 4–5 min until glossy. Serve with steamed broccoli and halved jammy egg for His Portions."
    ]
  }
};
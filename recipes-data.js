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
      { qty: 12.5, unit: "cups", name: "coleslaw mix (~2 standard 14–16 oz bags)" },
      { qty: 5, unit: "large", name: "eggs, jammy-boiled 6.5 min (for His Portions)" }
    ],
    instructions: [
      "Pressure-cook pork with gochujang, soy sauce, vinegar, garlic, and ginger; shred and toss in glaze.",
      "Keep coleslaw dry during prep; dress right before serving."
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

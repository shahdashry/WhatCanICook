const express = require("express");
const { GoogleGenAI } = require("@google/genai");
const { renderRecipeArtwork, buildAIArtworkUrl } = require("./recipeArtwork");
const { hasArabicName } = require("./cuisineFilter");
const { matchRecipeIngredients, prepareSearchTerms } = require("../public/ingredientMatcher");

const router = express.Router();
const MODEL_NAME = "gemini-3.8-flash";
const MAX_INGREDIENTS = 20;
const MAX_INGREDIENT_LENGTH = 80;
const RECIPE_COUNT = 3;
const RECIPE_CATEGORIES = [
  "Breakfast", "Rice & Pasta", "Meat & Chicken", "Seafood", "Vegetables",
  "Mahshi", "Soups", "Regional", "Desserts", "Bread & Bakery", "Drinks & Seasonal"
];

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[\u0623\u0625\u0622]/g, "\u0627")
    .replace(/\u0649/g, "\u064a")
    .replace(/\u0629/g, "\u0647")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const proteinAliases = {
  chicken: ["\u0641\u0631\u0627\u062e", "\u0641\u0631\u062e\u0647", "\u062f\u062c\u0627\u062c", "chicken"],
  beef: ["\u0644\u062d\u0645\u0647", "\u0644\u062d\u0645", "\u0644\u062d\u0648\u0645", "\u0628\u0642\u0631", "beef", "meat"],
  egg: ["\u0628\u064a\u0636", "\u0628\u064a\u0636\u0647", "\u0628\u064a\u0636\u062a\u064a\u0646", "eggs", "egg"]
};

function detectPrimaryProtein(ingredients) {
  const normalizedIngredients = ingredients.map(normalize);
  const detected = Object.entries(proteinAliases)
    .filter(([, aliases]) => {
      const normalizedAliases = aliases.map(normalize);
      return normalizedIngredients.some(ingredient =>
        ingredient.split(" ").some(word => normalizedAliases.includes(word))
      );
    })
    .map(([protein]) => protein);

  return detected;
}

const responseSchema = {
  type: "object",
  properties: {
    recipes: {
      type: "array",
      minItems: RECIPE_COUNT,
      maxItems: RECIPE_COUNT,
      items: {
        type: "object",
        properties: {
          nameAr: { type: "string" },
          mainProtein: {
            type: "string",
            enum: ["chicken", "beef", "egg", "meat", "pigeon", "shrimp", "seafood", "fish", "liver", "sausage", "pastrami", "legumes", "cheese", "none"]
          },
          category: { type: "string", enum: RECIPE_CATEGORIES },
          ingredients: {
            type: "array",
            items: {
              type: "object",
              properties: {
                nameAr: { type: "string" },
                quantity: { type: "string" }
              },
              required: ["nameAr", "quantity"],
              additionalProperties: false
            }
          },
          instructionsAr: { type: "array", items: { type: "string" } },
          prepTimeMinutes: { type: "integer", minimum: 1 },
          cookTimeMinutes: { type: "integer", minimum: 1 }
        },
        required: ["nameAr", "mainProtein", "category", "ingredients", "instructionsAr", "prepTimeMinutes", "cookTimeMinutes"],
        additionalProperties: false
      }
    }
  },
  required: ["recipes"],
  additionalProperties: false
};

function buildPrompt(ingredients, primaryProtein, category) {
  const proteinRule = primaryProtein
    ? `The primary protein is strictly ${primaryProtein}. Every recipe must use this as its mainProtein and must be centered on this protein only. Do not substitute another protein.`
    : ingredients.length
      ? "Choose a suitable primary protein from the supplied ingredients. Do not force a specific protein."
      : "No primary protein was specified. Choose one only when it naturally fits the selected category; use none for categories such as drinks or desserts when appropriate.";

  const categoryGuidance = {
    "Breakfast": "Generate breakfast dishes that fit the supplied ingredients.",
    "Rice & Pasta": "Generate dishes where rice or pasta is a central ingredient.",
    "Meat & Chicken": "Generate main dishes centered on beef/meat or chicken, consistent with the primary protein rule.",
    "Seafood": "Generate fish or seafood dishes only.",
    "Vegetables": "Generate vegetable-centered, meatless dishes.",
    "Mahshi": "Generate mahshi: vegetables or leaves stuffed with a suitable filling.",
    "Soups": "Generate soup or broth dishes only.",
    "Regional": "Generate a recognizable regional dish.",
    "Desserts": "Generate sweet desserts only.",
    "Bread & Bakery": "Generate bread, pastry, or bakery recipes, not a plated main meal.",
    "Drinks & Seasonal": "Generate a drink or seasonal beverage only."
  };
  const categoryRule = category
    ? `MANDATORY CATEGORY: ${category}. ${categoryGuidance[category]} All three recipes must genuinely fit this category based on their name, ingredients, and preparation, and each recipe's category field must be exactly ${JSON.stringify(category)}. Do not return recipes from another category.`
    : `No category was selected (the user chose all categories). Do not force one category. Choose suitable categories freely from: ${RECIPE_CATEGORIES.join(", ")}.`;

  const ingredientRule = ingredients.length
    ? `Use these ingredients supplied by the user: ${ingredients.join(", ")}. The user has NO other ingredients: every recipe must be cookable using ONLY these ingredients plus basic pantry items (salt, black pepper, water, and cooking oil). Do not add any other ingredient, not even common ones such as onion, garlic, tomato, flour, butter, milk, cream or spices, unless it is in the user's list.`
    : "The user did not provide specific ingredients. Choose common, practical ingredients appropriate to the selected category and do not claim any ingredients were supplied by the user.";

  return `You are a helpful recipe assistant. Create ${RECIPE_COUNT} varied, practical recipes from any cuisine that fit the requested category and ingredients. Do not restrict or reject recipes based on country or cuisine of origin. Write each displayed recipe name in Arabic, even when the dish comes from another cuisine.

${ingredientRule}
Primary protein rule: ${proteinRule}
${categoryRule}

Every recipe object MUST include a category property. Write recipe names, ingredients, and instructions in Arabic. Include practical ingredient quantities, clear preparation steps, and times in minutes. Set each category to exactly one approved value from this list: ${RECIPE_CATEGORIES.join(", ")}. If all categories are allowed, vary categories when appropriate; never invent a category. Return JSON only, matching the supplied schema, with no Markdown or extra text.`;
}

function isValidRecipe(recipe) {
  return recipe &&
    typeof recipe.nameAr === "string" && recipe.nameAr.trim() &&
    typeof recipe.mainProtein === "string" &&
    Array.isArray(recipe.ingredients) && recipe.ingredients.length > 0 &&
    recipe.ingredients.every(item =>
      item && typeof item.nameAr === "string" && typeof item.quantity === "string"
    ) &&
    Array.isArray(recipe.instructionsAr) && recipe.instructionsAr.length > 0 &&
    Number.isInteger(recipe.prepTimeMinutes) && recipe.prepTimeMinutes > 0 &&
    Number.isInteger(recipe.cookTimeMinutes) && recipe.cookTimeMinutes > 0;
}

function inferRecipeCategory(recipe) {
  const ingredientNames = Array.isArray(recipe.ingredients)
    ? recipe.ingredients.map(item => typeof item === "string" ? item : item && item.nameAr || "")
    : [];
  const text = normalize([recipe.nameAr, ...ingredientNames].join(" "));
  const hasAny = terms => terms.some(term => text.includes(normalize(term)));

  if (hasAny(["\u0645\u062d\u0634\u064a", "\u0648\u0631\u0642 \u0639\u0646\u0628 \u0645\u062d\u0634\u064a", "mahshi", "stuffed vine leaves"])) return "Mahshi";
  if (hasAny(["\u0634\u0648\u0631\u0628\u0647", "\u062d\u0633\u0627\u0621", "\u0645\u0631\u0642\u0647", "soup", "broth"])) return "Soups";
  if (hasAny(["\u0645\u0634\u0631\u0648\u0628", "\u0639\u0635\u064a\u0631", "\u0633\u062d\u0644\u0628", "\u062e\u0631\u0648\u0628", "\u0642\u0645\u0631 \u0627\u0644\u062f\u064a\u0646", "\u062a\u0645\u0631 \u0647\u0646\u062f\u064a", "drink", "beverage", "juice"])) return "Drinks & Seasonal";
  if (hasAny(["\u0631\u0632 \u0628\u0644\u0628\u0646", "\u062d\u0644\u0648", "\u0643\u064a\u0643", "\u0628\u0633\u0628\u0648\u0633\u0647", "\u0643\u0646\u0627\u0641\u0647", "\u0642\u0637\u0627\u064a\u0641", "\u0645\u0647\u0644\u0628\u064a\u0647", "dessert", "cake", "pudding", "sweet"])) return "Desserts";
  if (hasAny(["\u062e\u0628\u0632", "\u0639\u064a\u0634", "\u0641\u0637\u064a\u0631", "\u0641\u0637\u0627\u064a\u0631", "\u0645\u0639\u062c\u0646\u0627\u062a", "\u0645\u062e\u0628\u0648\u0632\u0627\u062a", "bread", "bakery", "pastry"])) return "Bread & Bakery";
  if (["fish", "shrimp", "seafood"].includes(recipe.mainProtein) || hasAny(["\u0633\u0645\u0643", "\u062c\u0645\u0628\u0631\u064a", "\u0642\u0631\u064a\u062f\u0633", "\u0633\u0631\u062f\u064a\u0646", "\u062a\u0648\u0646\u0647", "\u0641\u064a\u0644\u064a\u0647", "seafood", "salmon", "tuna", "fish", "shrimp"])) return "Seafood";
  if (["chicken", "beef", "meat", "liver", "sausage", "pastrami"].includes(recipe.mainProtein) || hasAny(["\u0641\u0631\u0627\u062e", "\u0644\u062d\u0645", "\u0643\u0628\u062f", "\u0633\u062c\u0642", "chicken", "beef", "meat"])) return "Meat & Chicken";
  if (hasAny(["\u0627\u0633\u0643\u0646\u062f\u0631\u0627\u0646\u064a", "\u0635\u0639\u064a\u062f\u064a", "\u0646\u0648\u0628\u064a", "\u0633\u064a\u0646\u0627\u0648\u064a", "\u0628\u062f\u0648\u064a", "egyptian regional"])) return "Regional";
  if (hasAny(["\u0641\u0637\u0627\u0631", "\u0641\u0648\u0644", "\u0637\u0639\u0645\u064a\u0647", "\u0634\u0643\u0634\u0648\u0643\u0647", "breakfast", "foul", "taameya"])) return "Breakfast";
  if (hasAny(["\u0627\u0631\u0632", "\u0631\u0632", "\u0645\u0643\u0631\u0648\u0646\u0647", "\u0644\u0633\u0627\u0646 \u0639\u0635\u0641\u0648\u0631", "rice", "pasta", "noodles"])) return "Rice & Pasta";
  if (hasAny(["\u062e\u0636\u0627\u0631", "\u0628\u0627\u0630\u0646\u062c\u0627\u0646", "\u0643\u0648\u0633\u0647", "\u0628\u0637\u0627\u0637\u0633", "\u0642\u0631\u0646\u0628\u064a\u0637", "\u0628\u0627\u0645\u064a\u0647", "\u0645\u0644\u0648\u062e\u064a\u0647", "\u0641\u0627\u0635\u0648\u0644\u064a\u0627", "vegetable"])) return "Vegetables";
  return null;
}

function sanitizedProviderMessage(error) {
  let message = "Provider error message unavailable";

  try {
    const parsed = JSON.parse(String(error && error.message || ""));
    if (parsed.error && typeof parsed.error.message === "string") {
      message = parsed.error.message;
    }
  } catch {
    // Do not log an unstructured error that could contain request details.
  }

  return message
    .replace(/AIza[0-9A-Za-z_-]+/g, "[REDACTED]")
    .replace(/\bBearer\s+\S+/gi, "Bearer [REDACTED]")
    .replace(/[\r\n\t]+/g, " ")
    .slice(0, 500);
}

async function generateContentWith503Retry(ai, request) {
  try {
    return await ai.models.generateContent(request);
  } catch (error) {
    const status = Number(error && (error.status || error.statusCode || error.code));
    if (status !== 503) throw error;

    await new Promise(resolve => setTimeout(resolve, 1000));
    return ai.models.generateContent(request);
  }
}

router.get("/image.svg", (req, res) => {
  const name = typeof req.query.name === "string" ? req.query.name.slice(0, 120) : "وصفة مصرية";
  const category = typeof req.query.category === "string" ? req.query.category.slice(0, 40) : "";
  const mainProtein = typeof req.query.protein === "string" ? req.query.protein.slice(0, 40) : "";
  const ingredientText = typeof req.query.ingredients === "string" ? req.query.ingredients.slice(0, 300) : "";
  const recipe = { nameAr: name, category, mainProtein, ingredients: ingredientText.split(",").filter(Boolean) };

  res.set("Cache-Control", "public, max-age=31536000, immutable");
  res.type("image/svg+xml").send(renderRecipeArtwork(recipe));
});

router.post("/generate", async (req, res) => {
  const rawIngredients = req.body && req.body.ingredients;
  const rawCategory = req.body && req.body.category;
  const category = rawCategory == null || rawCategory === "all" ? null : rawCategory;

  if (category !== null && !RECIPE_CATEGORIES.includes(category)) {
    return res.status(400).json({ message: "Invalid recipe category." });
  }

  if (!Array.isArray(rawIngredients) || rawIngredients.length > MAX_INGREDIENTS || (rawIngredients.length === 0 && !category)) {
    return res.status(400).json({
      message: `أرسل من مكون واحد إلى ${MAX_INGREDIENTS} مكونات في مصفوفة ingredients.`
    });
  }

  if (rawIngredients.some(item => typeof item !== "string" || !item.trim() || item.trim().length > MAX_INGREDIENT_LENGTH)) {
    return res.status(400).json({
      message: `يجب أن يكون كل مكون نصًا غير فارغ ولا يتجاوز ${MAX_INGREDIENT_LENGTH} حرفًا.`
    });
  }

  const ingredients = prepareSearchTerms(rawIngredients).map(item => item.input);
  const detectedProteins = detectPrimaryProtein(ingredients);

  if (detectedProteins.length > 1) {
    return res.status(400).json({
      message: "أدخل نوعًا واحدًا فقط من البروتين الأساسي: فراخ أو لحمة أو بيض."
    });
  }

  const primaryProtein = detectedProteins[0] || null;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(503).json({
      message: "خدمة توليد الوصفات غير مهيأة. أضف GEMINI_API_KEY إلى ملف .env على الخادم."
    });
  }

  try {
    const ai = new GoogleGenAI({ apiKey, httpOptions: { retryOptions: { attempts: 1 } } });
    const constrainedResponseSchema = category ? {
      ...responseSchema,
      properties: {
        ...responseSchema.properties,
        recipes: {
          ...responseSchema.properties.recipes,
          items: {
            ...responseSchema.properties.recipes.items,
            properties: {
              ...responseSchema.properties.recipes.items.properties,
              category: { type: "string", enum: [category] }
            }
          }
        }
      }
    } : responseSchema;
    const request = {
      model: MODEL_NAME,
      contents: buildPrompt(ingredients, primaryProtein, category),
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: constrainedResponseSchema,
        temperature: 0.8,
        thinkingConfig: { thinkingLevel: "low" }
      }
    };
    const response = await generateContentWith503Retry(ai, request);

    if (!response.text) {
      return res.status(502).json({ message: "لم تُرجع خدمة Gemini وصفات قابلة للقراءة." });
    }

    let data;
    try {
      data = JSON.parse(response.text);
    } catch {
      return res.status(502).json({ message: "أعادت خدمة Gemini استجابة JSON غير صالحة." });
    }

    if (!data || !Array.isArray(data.recipes)) {
      console.info("Gemini recipe validation", JSON.stringify({
        received: 0, accepted: 0, rejected: 0,
        rejectionReasons: { invalidResponse: 1 }
      }));
      return res.status(502).json({ message: "Gemini returned an invalid recipes response." });
    }

    const acceptedRecipes = [];
    const rejectionReasons = {
      invalidStructure: 0,
      unconfirmedCategory: 0,
      categoryMismatch: 0,
      proteinMismatch: 0,
      nameWithoutArabic: 0,
      ingredientMismatch: 0
    };

    for (const recipe of data.recipes) {
      if (!isValidRecipe(recipe)) {
        rejectionReasons.invalidStructure++;
        continue;
      }

      const responseCategory = RECIPE_CATEGORIES.includes(recipe.category) ? recipe.category : null;
      const resolvedCategory = responseCategory || inferRecipeCategory(recipe);
      if (!resolvedCategory || !RECIPE_CATEGORIES.includes(resolvedCategory)) {
        rejectionReasons.unconfirmedCategory++;
        continue;
      }
      if (category && resolvedCategory !== category) {
        rejectionReasons.categoryMismatch++;
        continue;
      }
      if (primaryProtein && recipe.mainProtein !== primaryProtein) {
        rejectionReasons.proteinMismatch++;
        continue;
      }

      const ingredientMatch = matchRecipeIngredients(recipe.ingredients, ingredients);
      if (ingredients.length && !ingredientMatch.isMatch) {
        rejectionReasons.ingredientMismatch++;
        continue;
      }

      if (!hasArabicName(recipe)) {
        rejectionReasons.nameWithoutArabic++;
        continue;
      }

      recipe.category = resolvedCategory;
      recipe.matchedIngredients = ingredientMatch.matchedIngredients;
      recipe.matchedCount = ingredientMatch.matchedCount;
      recipe.requiredCount = ingredientMatch.requiredCount;
      recipe.missingIngredients = ingredientMatch.missingIngredients;
      recipe.percentage = ingredientMatch.percentage;
      recipe.imageUrl = buildAIArtworkUrl(recipe);
      acceptedRecipes.push(recipe);
    }

    const rejectedCount = data.recipes.length - acceptedRecipes.length;
    console.info("Gemini recipe validation", JSON.stringify({
      received: data.recipes.length,
      accepted: acceptedRecipes.length,
      rejected: rejectedCount,
      rejectionReasons
    }));

    if (!acceptedRecipes.length) {
      return res.status(502).json({
        message: "Gemini returned no valid recipes matching the selected protein and category. Please try again."
      });
    }

    return res.json({
      total: acceptedRecipes.length,
      detectedProtein: primaryProtein,
      recipes: acceptedRecipes,
      nameFilterStats: { reviewed: data.recipes.length, included: acceptedRecipes.length,
        excludedNameWithoutArabic: rejectionReasons.nameWithoutArabic,
        excludedOther: rejectionReasons.invalidStructure + rejectionReasons.unconfirmedCategory +
          rejectionReasons.categoryMismatch + rejectionReasons.proteinMismatch + rejectionReasons.ingredientMismatch,
      }
    });
  } catch (error) {
    const status = Number(error && (error.status || error.statusCode || error.code));
    console.error(
      "Gemini recipe generation failed.",
      status || "upstream error",
      sanitizedProviderMessage(error)
    );

    if (status === 429) {
      return res.status(429).json({ message: "تجاوزت الخدمة حد الطلبات مؤقتًا. انتظر قليلًا ثم حاول مرة أخرى." });
    }

    return res.status(502).json({ message: "تعذر توليد الوصفات الآن. حاول مرة أخرى لاحقًا." });
  }
});

module.exports = router;

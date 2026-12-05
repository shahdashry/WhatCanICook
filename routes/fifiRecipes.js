const express = require("express");

const router = express.Router();
const { hasArabicName, filterRecipes } = require("./cuisineFilter");
const { normalize, variantsFor, matchesIngredientName, matchRecipeIngredients, prepareSearchTerms } = require("../public/ingredientMatcher");
const DATA_BASE = "https://fifi.cooking/data";
const CACHE_TTL = 6 * 60 * 60 * 1000;
const MAX_CANDIDATES = 80;
const CONCURRENCY = 5;
const cache = new Map();

async function cachedJson(url) {
  const existing = cache.get(url);
  if (existing && existing.expiresAt > Date.now()) return existing.value;
  const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`Fifi returned HTTP ${response.status}`);
  const value = await response.json();
  cache.set(url, { value, expiresAt: Date.now() + CACHE_TTL });
  return value;
}

async function mapWithConcurrency(items, limit, callback) {
  const output = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      output[index] = await callback(items[index]);
    }
  }));
  return output;
}

function parseMinutes(value) {
  if (typeof value === "number" && Number.isFinite(value) && value > 0) return Math.round(value);
  const text = String(value || "").trim().replace(/[٠-٩]/g, digit => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
  const timeUnits = /\d+(?:\.\d+)?\s*(?:دقيقة|دقائق|ساعة|ساعات|minutes?|mins?|hours?|hrs?)/gi;
  const matches = [...text.matchAll(timeUnits)];
  if (!matches.length) return null;
  const remainder = text.replace(timeUnits, "");
  if (/دقيقة|دقائق|ساعة|ساعات|minutes?|mins?|hours?|hrs?/i.test(remainder)) return null;
  const total = matches.reduce((sum, match) => {
    const amount = Number(match[0].match(/\d+(?:\.\d+)?/)[0]);
    return sum + (/(?:ساعة|ساعات|hours?|hrs?)/i.test(match[0]) ? amount * 60 : amount);
  }, 0);
  return Number.isFinite(total) && total > 0 ? Math.round(total) : null;
}

function categoryForProject(value) {
  const category = normalize(value);
  const mappings = new Map([
    [normalize("لحوم وطيور"), "Meat & Chicken"],
    [normalize("بحريات"), "Seafood"],
    [normalize("نشويات"), "Rice & Pasta"],
    [normalize("خضروات"), "Vegetables"],
    [normalize("شوربات وحساء"), "Soups"],
    [normalize("حلويات شرقية"), "Desserts"],
    [normalize("مشروبات وآيس كريم"), "Drinks & Seasonal"],
    [normalize("معجنات"), "Bread & Bakery"],
    [normalize("سلطات"), "Vegetables"]
  ]);
  return mappings.get(category) || value || "";
}

function isGuidanceRecord(recipe) {
  const title = normalize(`${recipe.title || ""} ${recipe.titleEn || ""} ${recipe.cookingMethod || ""}`);
  return /\b(tips?|storage|freezing|preserving|guide|advice)\b/.test(title) ||
    /نصائح|حفظ|تجميد|ارشادات|دليل/.test(title);
}

function mapFifiRecipe(data, indexEntry, requestedIngredients, category) {
  const recipe = data && data.recipe;
  if (!recipe || !Array.isArray(recipe.masterIngredients) || !Array.isArray(recipe.uniqueInstructions)) return null;
  if (isGuidanceRecord(recipe)) return null;

  const instructionsAr = recipe.uniqueInstructions
    .filter(step => step && step.text && step.importance !== "tip")
    .map(step => String(step.text).trim())
    .filter(Boolean);
  if (!instructionsAr.length) return null;

  const english = data.translations && data.translations.en;
  const englishIngredients = english && english.ingredients || {};
  const ingredients = recipe.masterIngredients.map(item => {
    const translated = englishIngredients[item.id] || {};
    return {
      nameAr: item.name || "",
      nameEn: translated.name || "",
      aliases: Array.isArray(item.aliases) ? item.aliases : [],
      quantity: item.standardAmount || "",
      required: true
    };
  }).filter(item => item.nameAr || item.nameEn);

  const ingredientMatch = matchRecipeIngredients(ingredients, requestedIngredients);
  if (!ingredientMatch.matchedCount) return null;

  const projectCategory = categoryForProject(recipe.category);
  if (category && category !== "all" && projectCategory !== category) return null;

  return {
    _id: `fifi-${recipe.id}`,
    _source: "fifi",
    slug: `fifi-${recipe.id}`,
    originalSourceId: recipe.id,
    sourceMetadata: {
      provider: "Fifi Recipes",
      recipeUrl: `${DATA_BASE}/recipes/${encodeURIComponent(recipe.id)}.json`,
      collection: "family archive, chapters 1-6",
      licensePolicy: "CC0 policy declared for the family collection; no individual license field"
    },
    nameAr: recipe.title || "",
    nameEn: recipe.titleEn || (english && english.title) || "",
    descriptionAr: "",
    descriptionEn: "",
    category: projectCategory,
    categoryAr: recipe.category || "",
    prepTime: parseMinutes(recipe.prepTime),
    cookTime: parseMinutes(recipe.cookTime),
    servings: recipe.servings || null,
    ingredients,
    instructionsAr,
    imageUrl: "",
    tags: [],
    matchedIngredients: ingredientMatch.matchedIngredients,
    missingIngredients: ingredientMatch.missingIngredients,
    matchedCount: ingredientMatch.matchedCount,
    requiredCount: ingredientMatch.requiredCount,
    percentage: ingredientMatch.percentage,
    chapterNumber: recipe.chapterNumber || indexEntry.chapter
  };
}

router.post("/search", async (req, res) => {
  const inputs = Array.isArray(req.body && req.body.ingredients)
    ? [...new Set(req.body.ingredients.map(value => String(value || "").trim()).filter(Boolean))]
    : [];
  const searchTerms = prepareSearchTerms(inputs).map(item => item.input);
  const category = req.body && req.body.category || "all";
  if (!searchTerms.length) return res.json({ source: "fifi", total: 0, recipes: [] });

  try {
    const [arabicIndex, englishIndex, arabicSearch, englishSearch] = await Promise.all([
      cachedJson(`${DATA_BASE}/tv/index/ar.json`),
      cachedJson(`${DATA_BASE}/tv/index/en.json`),
      cachedJson(`${DATA_BASE}/search/ar.json`),
      cachedJson(`${DATA_BASE}/search/en.json`)
    ]);
    const allowed = new Map();
    for (const entry of [...arabicIndex, ...englishIndex]) {
      if (entry && entry.id && Number(entry.chapter) >= 1 && Number(entry.chapter) <= 6) {
        allowed.set(entry.id, entry);
      }
    }

    const matches = [...allowed.entries()].map(([id, entry]) => {
      const searchable = String(arabicSearch[id] || "") + " " + String(englishSearch[id] || "");
      const matchedTerms = searchTerms.filter(term => variantsFor(term).some(variant => matchesIngredientName(searchable, variant)));
      return { id, entry, matchedTerms };
    }).filter(item => item.matchedTerms.length)
      .sort((a, b) => b.matchedTerms.length - a.matchedTerms.length || a.id.localeCompare(b.id))
      .slice(0, MAX_CANDIDATES);
    const details = await mapWithConcurrency(matches, CONCURRENCY, async match => {
      try {
        return { ...match, data: await cachedJson(`${DATA_BASE}/recipes/${encodeURIComponent(match.id)}.json`) };
      } catch (error) {
        console.warn("Fifi recipe detail unavailable:", match.id, error.message);
        return { ...match, data: null };
      }
    });
    const mappedRecipes = details.map(item => item.data && mapFifiRecipe(item.data, item.entry, searchTerms, category))
      .filter(Boolean)
      .sort((a, b) => b.matchedCount - a.matchedCount || b.percentage - a.percentage || a.nameAr.localeCompare(b.nameAr));
    const filtered = filterRecipes(mappedRecipes, hasArabicName);
    const strongMatches = filtered.recipes.filter(recipe => recipe.matchedCount === recipe.requiredCount);
    const nearMatches = filtered.recipes.filter(recipe => recipe.matchedCount > 0 && recipe.matchedCount < recipe.requiredCount);

    return res.json({ source: "fifi", total: strongMatches.length, strongMatches, nearMatches,
      recipes: [...strongMatches, ...nearMatches],
      nameFilterStats: filtered.nameFilterStats });
  } catch (error) {
    console.warn("Fifi Recipes unavailable:", error.message);
    return res.status(502).json({ source: "fifi", total: 0, recipes: [], message: "تعذر تحميل وصفات Fifi حاليًا." });
  }
});

module.exports = router;

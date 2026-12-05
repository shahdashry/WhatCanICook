const express = require("express");

const router = express.Router();
const { hasArabicName, filterRecipes } = require("./cuisineFilter");
const { canonicalKey, matchRecipeIngredients, prepareSearchTerms } = require("../public/ingredientMatcher");
const API_BASE = "https://www.themealdb.com/api/json/v1/1";
const MAX_CANDIDATES = 40;
const CONCURRENCY = 3;
const apiResponseCache = new Map();

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Each key maps to TheMealDB filter terms and the ingredient names that count as a match.
const INGREDIENTS = {
  chicken: { ar: ["فراخ", "فرخة", "دجاج", "دجاجة"], en: ["chicken", "chicken breast", "chicken thigh", "chicken leg"], queries: ["chicken", "chicken_breast"] },
  beef: { ar: ["لحم", "لحمة", "لحوم", "بقر", "لحم بقري"], en: ["beef", "meat"], queries: ["beef", "minced_beef"] },
  fish: { ar: ["سمك", "سمكة", "سمك فيليه", "سمك سلمون"], en: ["fish", "salmon", "tuna", "cod", "mackerel", "white fish"], queries: ["salmon", "tuna", "cod", "mackerel"] },
  shrimp: { ar: ["جمبري", "قريدس"], en: ["shrimp", "prawn"], queries: ["prawns", "shrimp"] },
  pasta: { ar: ["مكرونة", "معكرونة", "باستا"], en: ["pasta", "spaghetti", "macaroni", "penne", "linguine"], queries: ["pasta", "spaghetti", "macaroni"] },
  rice: { ar: ["أرز", "ارز", "رز"], en: ["rice"], queries: ["rice"] },
  egg: { ar: ["بيض", "بيضة", "بيضتين"], en: ["egg", "eggs"], queries: ["egg"] },
  tomato: { ar: ["طماطم", "طماطمية", "بندورة"], en: ["tomato", "tomatoes"], queries: ["tomato"] },
  potato: { ar: ["بطاطس", "بطاطا"], en: ["potato", "potatoes"], queries: ["potatoes"] },
  onion: { ar: ["بصل"], en: ["onion", "onions"], queries: ["onion"] },
  garlic: { ar: ["ثوم"], en: ["garlic"], queries: ["garlic"] },
  cheese: { ar: ["جبنة", "جبن"], en: ["cheese"], queries: ["cheese"] },
  milk: { ar: ["لبن", "حليب"], en: ["milk"], queries: ["milk"] },
  butter: { ar: ["زبدة"], en: ["butter"], queries: ["butter"] },
  cream: { ar: ["كريمة", "قشطة"], en: ["cream", "double cream"], queries: ["double cream"] },
  lemon: { ar: ["ليمون", "ليمونة"], en: ["lemon", "lemon juice"], queries: ["lemon"] },
  carrot: { ar: ["جزر"], en: ["carrot", "carrots"], queries: ["carrots"] },
  spinach: { ar: ["سبانخ"], en: ["spinach"], queries: ["spinach"] },
  mushroom: { ar: ["مشروم", "فطر"], en: ["mushroom", "mushrooms"], queries: ["mushrooms"] },
  bread: { ar: ["خبز", "عيش"], en: ["bread"], queries: ["bread"] },
  flour: { ar: ["دقيق", "طحين"], en: ["flour"], queries: ["flour"] },
  chickpea: { ar: ["حمص"], en: ["chickpea", "chickpeas", "chickpeas"], queries: ["chickpeas"] },
  lentil: { ar: ["عدس"], en: ["lentil", "lentils"], queries: ["lentils"] },
  cucumber: { ar: ["خيار"], en: ["cucumber"], queries: ["cucumber"] },
  zucchini: { ar: ["كوسة", "كوسا"], en: ["courgette", "zucchini"], queries: ["courgettes"] },
  eggplant: { ar: ["باذنجان"], en: ["aubergine", "eggplant"], queries: ["aubergine"] },
  pepper: { ar: ["فلفل", "فلفل رومي"], en: ["pepper", "bell pepper"], queries: ["pepper"] },
  oliveoil: { ar: ["زيت زيتون"], en: ["olive oil"], queries: ["olive oil"] },
  oil: { ar: ["زيت"], en: ["oil", "vegetable oil"], queries: ["oil"] },
  sugar: { ar: ["سكر"], en: ["sugar"], queries: ["sugar"] },
  honey: { ar: ["عسل"], en: ["honey"], queries: ["honey"] },
  yogurt: { ar: ["زبادي", "لبن رايب"], en: ["yoghurt", "yogurt"], queries: ["yogurt"] },
  beans: { ar: ["فاصوليا", "فول"], en: ["beans", "kidney beans", "broad beans"], queries: ["kidney beans"] }
};

const CATEGORY_MAP = {
  beef: "Meat & Chicken",
  chicken: "Meat & Chicken",
  dessert: "Desserts",
  goat: "Meat & Chicken",
  lamb: "Meat & Chicken",
  miscellaneous: "Regional",
  pasta: "Rice & Pasta",
  pork: "Meat & Chicken",
  seafood: "Seafood",
  side: "Vegetables",
  starter: "Breakfast",
  vegan: "Vegetables",
  vegetarian: "Vegetables"
};

function resolveIngredient(input) {
  const value = normalize(input);
  const canonical = canonicalKey(input);
  const canonicalLookup = canonical === "meat" ? "beef" : canonical;
  if (canonicalLookup && INGREDIENTS[canonicalLookup]) {
    return { key: canonicalLookup, ...INGREDIENTS[canonicalLookup] };
  }
  for (const [key, entry] of Object.entries(INGREDIENTS)) {
    const names = [key, ...entry.ar, ...entry.en].map(normalize);
    if (names.includes(value)) return { key, ...entry };
  }
  return null;
}

async function fetchJson(url) {
  const cached = apiResponseCache.get(url);
  if (cached && cached.expiresAt > Date.now()) return cached.data;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`TheMealDB returned HTTP ${response.status}`);
    const data = await response.json();
    const cacheDuration = url.includes("/lookup.php?") ? 24 * 60 * 60 * 1000 : 10 * 60 * 1000;
    if (apiResponseCache.size >= 300) apiResponseCache.delete(apiResponseCache.keys().next().value);
    apiResponseCache.set(url, { data, expiresAt: Date.now() + cacheDuration });
    return data;
  } finally {
    clearTimeout(timeout);
  }
}

async function mapWithConcurrency(items, limit, callback) {
  const results = new Array(items.length);
  let nextIndex = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (nextIndex < items.length) {
      const index = nextIndex++;
      results[index] = await callback(items[index], index);
    }
  }));
  return results;
}

function mealIngredients(meal) {
  const items = [];
  for (let index = 1; index <= 20; index++) {
    const name = String(meal[`strIngredient${index}`] || "").trim();
    if (!name) continue;
    items.push({
      nameAr: name,
      nameEn: name,
      quantity: String(meal[`strMeasure${index}`] || "").trim(),
      required: true
    });
  }
  return items;
}

function canonicalCategory(mealCategory) {
  return CATEGORY_MAP[normalize(mealCategory)] || "Regional";
}

function mainProtein(ingredients, category) {
  const text = normalize(ingredients.map(item => item.nameEn).join(" "));
  if (/\b(chicken)\b/.test(text)) return "chicken";
  if (/\b(beef|minced beef)\b/.test(text)) return "beef";
  if (/\b(fish|salmon|tuna|cod|mackerel|prawn|shrimp)\b/.test(text)) return /\b(prawn|shrimp)\b/.test(text) ? "shrimp" : "fish";
  if (/\b(egg|eggs)\b/.test(text)) return "egg";
  if (/\b(lamb|goat)\b/.test(text)) return "meat";
  return category === "Desserts" || category === "Vegetables" ? "none" : "none";
}

function mapMeal(meal, searchIngredients, category) {
  const ingredients = mealIngredients(meal);
  const match = matchRecipeIngredients(ingredients, searchIngredients.map(item => item.input));
  const mappedCategory = canonicalCategory(meal.strCategory);
  if (category && category !== "all" && mappedCategory !== category) return null;

  return {
    _id: `mealdb-${meal.idMeal}`,
    _source: "mealdb",
    slug: `mealdb-${meal.idMeal}`,
    nameAr: meal.strMeal || "",
    nameEn: meal.strMeal || "",
    descriptionAr: "",
    descriptionEn: "",
    category: mappedCategory,
    categoryAr: mappedCategory,
    mainProtein: mainProtein(ingredients, mappedCategory),
    region: meal.strArea || null,
    prepTime: null,
    cookTime: null,
    servings: null,
    ingredients,
    instructionsAr: meal.strInstructions ? [meal.strInstructions.trim()] : [],
    imageUrl: meal.strMealThumb || "",
    tags: meal.strTags ? meal.strTags.split(",").map(tag => tag.trim()).filter(Boolean) : [],
    matchedIngredients: match.matchedIngredients,
    missingIngredients: match.missingIngredients,
    matchedCount: match.matchedCount,
    requiredCount: match.requiredCount,
    percentage: match.percentage
  };
}

router.post("/search", async (req, res) => {
  const inputs = Array.isArray(req.body && req.body.ingredients)
    ? [...new Set(req.body.ingredients.map(item => String(item || "").trim()).filter(Boolean))]
    : [];
  const category = req.body && req.body.category || "all";
  const preparedInputs = prepareSearchTerms(inputs).map(item => item.input);
  const resolvedIngredients = preparedInputs
    .map(input => ({ input, entry: resolveIngredient(input) }))
    .filter(item => item.entry)
    .map(({ input, entry }) => ({ input, ...entry }));
  const searchIngredients = [...new Map(resolvedIngredients.map(item => [item.key, item])).values()];

  if (!searchIngredients.length || searchIngredients.length !== preparedInputs.length) {
    return res.json({ source: "mealdb", total: 0, recipes: [] });
  }

  try {
    const queryTasks = searchIngredients.map(item => ({ item, query: item.queries[0] }));
    const filterResponses = await mapWithConcurrency(queryTasks, CONCURRENCY, async ({ item, query }) => {
      const url = `${API_BASE}/filter.php?i=${encodeURIComponent(query)}`;
      const data = await fetchJson(url);
      return (Array.isArray(data.meals) ? data.meals : []).map(meal => ({
        id: meal.idMeal,
        preview: meal,
        matchedQuery: item.key
      }));
    });

    const candidates = new Map();
    for (const result of filterResponses.flat()) {
      if (!candidates.has(result.id)) candidates.set(result.id, { ...result, queryMatches: new Set() });
      candidates.get(result.id).queryMatches.add(result.matchedQuery);
    }

    const selectedCandidates = [...candidates.values()]
      .sort((a, b) => b.queryMatches.size - a.queryMatches.size || String(a.id).localeCompare(String(b.id)))
      .slice(0, MAX_CANDIDATES);
    const detailResponses = await mapWithConcurrency(selectedCandidates, CONCURRENCY, async candidate => {
      const data = await fetchJson(`${API_BASE}/lookup.php?i=${encodeURIComponent(candidate.id)}`);
      return Array.isArray(data.meals) ? data.meals[0] || null : null;
    });

    const qualifiedCandidates = detailResponses
      .filter(Boolean)
      .map(meal => mapMeal(meal, searchIngredients, category))
      .filter(recipe => recipe && recipe.requiredCount > 0 && recipe.matchedCount > 0)
      .sort((a, b) => b.matchedCount - a.matchedCount || b.percentage - a.percentage || a.nameEn.localeCompare(b.nameEn));
    const filtered = filterRecipes(qualifiedCandidates, hasArabicName);
    const strongMatches = filtered.recipes.filter(recipe => recipe.matchedCount === recipe.requiredCount);
    const nearMatches = filtered.recipes.filter(recipe => recipe.matchedCount > 0 && recipe.matchedCount < recipe.requiredCount);

    return res.json({ source: "mealdb", total: strongMatches.length, strongMatches, nearMatches,
      recipes: [...strongMatches, ...nearMatches],
      nameFilterStats: filtered.nameFilterStats });
  } catch (error) {
    console.warn("TheMealDB search unavailable:", error.message);
    return res.status(502).json({ source: "mealdb", total: 0, recipes: [], message: "تعذر تحميل وصفات المصدر الخارجي." });
  }
});

module.exports = router;

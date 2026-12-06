
const express = require("express");
const Recipe = require("../models/Recipe");
const { hasArabicName, filterRecipes } = require("./cuisineFilter");
const { prepareSearchTerms, matchRecipeIngredients } = require("../public/ingredientMatcher");

const router = express.Router();

function getMatch(recipe, requestedIngredients) {
  return matchRecipeIngredients(recipe.ingredients, requestedIngredients);
}

// GET /api/recipes/search?q=...
router.get("/search", async (req, res, next) => {
  try {
    const q = String(req.query.q || "").trim();

    if (!q) {
      return res.status(400).json({
        message: "اكتبي كلمة للبحث."
      });
    }

    const safe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(safe, "i");

    const recipes = await Recipe.find({
      $or: [
        { nameAr: regex },
        { nameEn: regex },
        { descriptionAr: regex },
        { tags: regex }
      ]
    }).sort({ nameAr: 1 }).lean();
    const filtered = filterRecipes(recipes, hasArabicName);

    res.json({
      count: filtered.recipes.length,
      recipes: filtered.recipes,
      nameFilterStats: filtered.nameFilterStats
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/recipes/search
router.post("/search", async (req, res, next) => {
  try {
    const available = prepareSearchTerms(req.body.ingredients).map(item => item.input);

    if (!available.length) {
      return res.status(400).json({
        message: "أضيفي مكونًا واحدًا على الأقل."
      });
    }

    const category = req.body.category;
const filter = {};

    if (category && category !== "all") {
      filter.category = category;
    }
const recipes = await Recipe.find(filter).lean();
    const nameFiltered = filterRecipes(recipes, hasArabicName);

    const results = nameFiltered.recipes.map(recipe => ({
      ...recipe,
      ...getMatch(recipe, available)
    })).filter(recipe => recipe.requiredCount > 0 && recipe.matchedCount > 0);

    // Strong: you already have everything the recipe needs.
    // Near: you are missing only one or two ingredients.
    const strongMatches = results.filter(recipe => recipe.isMatch);
    const nearMatches = results.filter(recipe => recipe.isNear);

    // Prefer recipes that use more of what the user typed, then fewer missing ingredients.
    const sortMatches = (a, b) => {
      if (b.usedCount !== a.usedCount) {
        return b.usedCount - a.usedCount;
      }

      if (b.percentage !== a.percentage) {
        return b.percentage - a.percentage;
      }

      return b.matchedCount - a.matchedCount;
    };
    strongMatches.sort(sortMatches);
    nearMatches.sort(sortMatches);

    res.json({
      total: strongMatches.length,
      strongMatches,
      // Keep only the closest suggestions so the list stays readable.
      nearMatches: nearMatches.slice(0, 20),
      nameFilterStats: nameFiltered.nameFilterStats
    });

  } catch (error) {
    next(error);
  }
});

// GET /api/recipes?category=Breakfast
router.get("/", async (req, res, next) => {
  try {
    const filter = req.query.category && req.query.category !== "all"
      ? { category: req.query.category }
      : {};

    const recipes = await Recipe.find(filter).sort({ nameAr: 1 }).lean();
    const filtered = filterRecipes(recipes, hasArabicName);

    res.json({
      count: filtered.recipes.length,
      recipes: filtered.recipes,
      nameFilterStats: filtered.nameFilterStats
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/recipes/:id
router.get("/:id", async (req, res, next) => {
  try {
    const value = req.params.id;

    const recipe = /^[0-9a-fA-F]{24}$/.test(value)
      ? await Recipe.findById(value)
      : await Recipe.findOne({ slug: value });

    if (!recipe) {
      return res.status(404).json({
        message: "الوصفة غير موجودة."
      });
    }

    res.json(recipe);
  } catch (error) {
    next(error);
  }
});

module.exports = router;

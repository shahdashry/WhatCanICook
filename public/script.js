const API_URL = "/api/recipes";
const AI_API_URL = "/api/ai-recipes/generate";
const MEALDB_API_URL = "/api/external-recipes/search";
const FIFI_API_URL = "/api/fifi-recipes/search";
const ingredientInput = document.getElementById("ingredientInput");
const ingredientChips = document.getElementById("ingredientChips");
const categoryFilter = document.getElementById("categoryFilter");
const searchButton = document.getElementById("searchButton");
const strongResults = document.getElementById("strongResults");
const nearResults = document.getElementById("nearResults");
const nearSection = document.getElementById("nearSection");
const resultsMessage = document.getElementById("resultsMessage");
const resultsCount = document.getElementById("resultsCount");
const favoritesGrid = document.getElementById("favoritesGrid");
const favoritesEmpty = document.getElementById("favoritesEmpty");
const recipeModal = document.getElementById("recipeModal");
const modalContent = document.getElementById("modalContent");

let ingredients = [];
let currentResults = [];
let nearResultsData = [];
let searchRequestId = 0;
const aiRequestsInFlight = new Set();
const aiQuotaBlockedSearches = new Map();
const aiResultsCache = new Map();
let favorites = JSON.parse(localStorage.getItem("whatCanICookFavorites") || "[]");

function aiSearchKey(searchIngredients, category) {
  return JSON.stringify([
    [...new Set(searchIngredients.map(item => item.trim().toLocaleLowerCase()))].sort(),
    category || "all"
  ]);
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderChips() {
  if (!ingredients.length) {
    ingredientChips.innerHTML = '<span class="chips-empty">لسه مضفتيش مكونات</span>';
    return;
  }
  ingredientChips.innerHTML = ingredients.map((item, index) => `
    <span class="chip">${escapeHtml(item)}
      <button type="button" data-remove="${index}" aria-label="حذف ${escapeHtml(item)}">×</button>
    </span>`).join("");
}
function addIngredientsFromInput() {
  const values = ingredientInput.value
    .split(/[,،;+\n]+/)
    .map(value => value.trim())
    .filter(Boolean);

  values.forEach(value => {
    const duplicate = ingredients.some(
      item => item.toLocaleLowerCase() === value.toLocaleLowerCase()
    );

    if (!duplicate) {
      ingredients.push(value);
    }
  });

  ingredientInput.value = "";
  renderChips();
}

function isFavorite(id) {
  return favorites.some(item => item._id === id);
}

function hasArabicDisplayedName(recipe) {
  const displayedName = String(recipe && recipe.nameAr || "");
  return Array.from(displayedName).some(character =>
    /\p{Script=Arabic}/u.test(character) && /\p{Letter}/u.test(character)
  );
}

function keepArabicNamedRecipes(recipes) {
  return (Array.isArray(recipes) ? recipes : []).filter(hasArabicDisplayedName);
}

function normalizeRecipeTitle(value) {
  return String(value || "")
    .toLocaleLowerCase()
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[^\p{L}\p{N}]/gu, "");
}

function recipeTitleKeys(recipe) {
  return [recipe.nameEn, recipe.nameAr]
    .map(normalizeRecipeTitle)
    .filter(Boolean);
}

function recipeSourcePriority(recipe) {
  return { mongodb: 0, gemini: 1, mealdb: 2, fifi: 3 }[recipe._source] ?? 4;
}

function mergeRecipeResults(existing, incoming) {
  const merged = keepArabicNamedRecipes(existing);
  keepArabicNamedRecipes(incoming).forEach(recipe => {
    const keys = recipeTitleKeys(recipe);
    const duplicateIndex = merged.findIndex(item => {
      const existingKeys = recipeTitleKeys(item);
      return keys.some(key => existingKeys.includes(key));
    });
    if (duplicateIndex < 0) {
      merged.push(recipe);
    } else if (recipeSourcePriority(recipe) < recipeSourcePriority(merged[duplicateIndex])) {
      merged[duplicateIndex] = recipe;
    }
  });
  return merged;
}

function updateResultCounts() {
  resultsCount.textContent = `${currentResults.length} \u0645\u0637\u0627\u0628\u0642\u0629 \u00b7 ${nearResultsData.length} \u0642\u0631\u064a\u0628\u0629`;
}

function integrateRecipeResults(recipes, searchIngredients) {
  const matched = (Array.isArray(recipes) ? recipes : []).filter(recipe => recipe && typeof recipe === "object")
    .map(recipe => ({
      ...recipe,
      ...window.IngredientMatcher.matchRecipeIngredients(recipe.ingredients, searchIngredients)
    }))
    .filter(recipe => recipe.requiredCount > 0 && recipe.matchedCount > 0 && hasArabicDisplayedName(recipe));
  // Exact: the user has everything the recipe needs. Near: only one or two ingredients are missing.
  const exact = matched.filter(recipe => recipe.matchedCount === recipe.requiredCount);
  const near = matched.filter(recipe => window.IngredientMatcher.isNearMatch(recipe))
    .map(recipe => ({ ...recipe, nearMatch: true }));
  currentResults = mergeRecipeResults(currentResults, exact);
  nearResultsData = mergeRecipeResults(nearResultsData, near)
    .filter(recipe => !currentResults.some(exactRecipe => recipeTitleKeys(exactRecipe).some(key => recipeTitleKeys(recipe).includes(key))));
  // Recipes that use more of the typed ingredients come first.
  currentResults.sort((a, b) => (b.usedCount || 0) - (a.usedCount || 0) || b.percentage - a.percentage || b.matchedCount - a.matchedCount);
  nearResultsData.sort((a, b) => (b.usedCount || 0) - (a.usedCount || 0) || b.percentage - a.percentage ||
    String(a.category || "").localeCompare(String(b.category || "")));
}

function buildLocalRecipeIdeas(searchIngredients) {
  const templates = [
    { id: "chicken-pasta-alfredo", nameAr: "نجرسكو بالفراخ", category: "Rice & Pasta", components: ["فراخ", "مكرونة", "كريمة", "جبنة"] },
    { id: "chicken-pasta-bake", nameAr: "طاجن مكرونة بالفراخ", category: "Rice & Pasta", components: ["فراخ", "مكرونة", "صلصة طماطم", "جبنة"] },
    { id: "chicken-creamy-pasta", nameAr: "مكرونة بالفراخ والصوص", category: "Rice & Pasta", components: ["فراخ", "مكرونة", "كريمة"] },
    { id: "chicken-pasta-bechamel", nameAr: "مكرونة بشاميل بالفراخ", category: "Rice & Pasta", components: ["فراخ", "مكرونة", "لبن", "دقيق", "زبدة"] },
    { id: "chicken-vegetable-pasta", nameAr: "مكرونة بالفراخ والخضار", category: "Rice & Pasta", components: ["فراخ", "مكرونة", "جزر", "فلفل"] },
    { id: "beef-onion-tagine", nameAr: "طاجن لحمة بالبصل", category: "Meat & Chicken", components: ["لحمة", "بصل", "صلصة طماطم"] },
    { id: "beef-onion-oven", nameAr: "لحمة بالبصل في الفرن", category: "Meat & Chicken", components: ["لحمة", "بصل", "ثوم", "بهارات"] },
    { id: "chicken-mushroom-pasta", nameAr: "مكرونة بالفراخ والمشروم", category: "Rice & Pasta", components: ["فراخ", "مشروم", "مكرونة", "كريمة"] },
    { id: "chicken-mushroom-pan", nameAr: "فراخ بالمشروم والصوص", category: "Meat & Chicken", components: ["فراخ", "مشروم", "كريمة", "ثوم"] },
    { id: "fish-rice-sayadeya", nameAr: "فكرة سمك وأرز على طريقة الصيادية", category: "Seafood", components: ["سمك", "أرز", "بصل", "كمون"] },
    { id: "fish-rice-oven", nameAr: "سمك وأرز في الفرن", category: "Seafood", components: ["سمك", "أرز", "طماطم", "ثوم"] }
  ];
  const existingTitles = new Set([...currentResults, ...nearResultsData].flatMap(recipe => recipeTitleKeys(recipe)));
  return templates.flatMap(template => {
    const ingredients = template.components.map(nameAr => ({ nameAr, required: true }));
    // Suggest an idea only when the user lacks one or two of its ingredients.
    const ideaMatch = window.IngredientMatcher.matchRecipeIngredients(ingredients, searchIngredients);
    if (!ideaMatch.isNear) return [];
    const titleKey = normalizeRecipeTitle(template.nameAr);
    if (existingTitles.has(titleKey)) return [];
    const available = ingredients.filter(item => ideaMatch.matchedIngredients.includes(item.nameAr));
    const missing = ingredients.filter(item => !available.includes(item));
    return [{
      _id: `idea-${template.id}`,
      _source: "idea",
      ideaOnly: true,
      nearMatch: true,
      nameAr: template.nameAr,
      nameEn: "",
      descriptionAr: "فكرة مقترحة غير موثقة، وليست وصفة من أحد المصادر.",
      category: template.category,
      ingredients,
      instructionsAr: [],
      imageUrl: "",
      matchedIngredients: available.map(item => item.nameAr),
      matchedCount: available.length,
      requiredCount: ingredients.length,
      missingIngredients: missing.map(item => item.nameAr),
      percentage: ingredients.length ? Math.round(available.length / ingredients.length * 100) : 0
    }];
  });
}

function appendLocalRecipeIdeas(searchIngredients) {
  const ideas = buildLocalRecipeIdeas(searchIngredients);
  nearResultsData = mergeRecipeResults(nearResultsData, ideas);
}

function toggleFavorite(recipe) {
  if (isFavorite(recipe._id)) {
    favorites = favorites.filter(item => item._id !== recipe._id);
    showToast("اتشالت من المفضلة");
  } else {
    favorites.push(["gemini", "mealdb", "fifi"].includes(recipe._source) ? { ...recipe } : {
      _id: recipe._id, slug: recipe.slug, nameAr: recipe.nameAr, nameEn: recipe.nameEn,
      descriptionAr: recipe.descriptionAr, imageUrl: recipe.imageUrl,
      prepTime: recipe.prepTime, cookTime: recipe.cookTime, servings: recipe.servings
    });
    showToast("اتضافت للمفضلة ❤️");
  }
  localStorage.setItem("whatCanICookFavorites", JSON.stringify(favorites));
  updateFavoriteCount();
  renderFavorites();
  renderRecipeLists();
}

function updateFavoriteCount() {
  const visibleCount = keepArabicNamedRecipes(favorites).length;
  document.getElementById("favCount").textContent = visibleCount;
  document.getElementById("favoritesCount").textContent = `${visibleCount} وصفة`;
}

function recipeImageUrl(recipe) {
  return window.resolveRecipePhoto(recipe).imageUrl;
}

function recipePhotoCredit(recipe) {
  const photo = window.resolveRecipePhoto(recipe);
  if (!photo.sourceUrl) return "";
  const author = escapeHtml(photo.attribution);
  const source = escapeHtml(photo.sourceUrl);
  const license = escapeHtml(photo.license);
  const licenseUrl = escapeHtml(photo.licenseUrl);
  return `<span class="photo-credit">الصورة: <a href="${source}" target="_blank" rel="noopener noreferrer">${author}</a> · <a href="${licenseUrl}" target="_blank" rel="noopener noreferrer">${license}</a></span>`;
}

function recipeCard(recipe) {
  if (!hasArabicDisplayedName(recipe)) return "";
  const photoUrl = recipeImageUrl(recipe);
  const prepTime = recipe.prepTime ?? recipe.prepTimeMinutes;
  const cookTime = recipe.cookTime ?? recipe.cookTimeMinutes;
  const recipeIngredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
  const ingredientsText = recipeIngredients.map(item => typeof item === "string" ? item : `${item.nameAr || ""}${item.quantity ? ` - ${item.quantity}` : ""}`);
  const instructions = Array.isArray(recipe.instructionsAr) ? recipe.instructionsAr : [];
  const detailsId = `recipe-details-${escapeHtml(recipe._id)}`;
  return `<article class="recipe-card">
    <div class="card-image">
      ${photoUrl ? `<img src="${escapeHtml(photoUrl)}" alt="${escapeHtml(recipe.nameAr)}" loading="lazy" onerror="this.remove()">` : ""}
      ${recipePhotoCredit(recipe)}
      <button class="fav-button ${isFavorite(recipe._id) ? "active" : ""}" data-favorite="${escapeHtml(recipe._id)}" aria-label="\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0645\u0641\u0636\u0644\u0629">${isFavorite(recipe._id) ? "&#9829;" : "&#9825;"}</button>
    </div>
    <div class="card-body">
      <h3>${escapeHtml(recipe.nameAr || "\u0648\u0635\u0641\u0629 \u062c\u062f\u064a\u062f\u0629")}</h3>
      ${recipe.ideaOnly
        ? `<p class="near-match-summary"><b>\u0641\u0643\u0631\u0629 \u0645\u0642\u062a\u0631\u062d\u0629 \u063a\u064a\u0631 \u0645\u0648\u062b\u0642\u0629</b><br>\u0627\u0644\u0645\u062a\u0627\u062d: ${escapeHtml(recipe.matchedCount)} / ${escapeHtml(recipe.requiredCount)}<br>\u064a\u0646\u0642\u0635\u0643: ${escapeHtml((recipe.missingIngredients || []).join("\u060c "))}</p>`
        : recipe.nearMatch ? `<p class="near-match-summary">\u0627\u0644\u0645\u062a\u0648\u0641\u0631: ${escapeHtml(recipe.matchedCount)} / ${escapeHtml(recipe.requiredCount)} \u0645\u0643\u0648\u0646\u0627\u062a<br>\u064a\u0646\u0642\u0635\u0643: ${escapeHtml((recipe.missingIngredients || []).join("\u060c "))}</p>` : ""}
      <p class="card-description">${escapeHtml(recipe.descriptionAr || "")}</p>
      <div class="card-meta">${prepTime != null ? `<span>\u062a\u062d\u0636\u064a\u0631: ${escapeHtml(prepTime)} \u062f\u0642\u064a\u0642\u0629</span>` : ""}${cookTime != null ? `<span>\u0637\u0647\u064a: ${escapeHtml(cookTime)} \u062f\u0642\u064a\u0642\u0629</span>` : ""}${recipe.mainProtein ? `<span>${escapeHtml(proteinLabel(recipe.mainProtein))}</span>` : ""}</div>
      <div class="recipe-card-details hidden" id="${detailsId}">
        <div class="ingredient-summary"><b>\u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062a \u0648\u0627\u0644\u0645\u0642\u0627\u062f\u064a\u0631:</b> ${escapeHtml(ingredientsText.join(", ") || "-")}</div>
        <div class="ingredient-summary"><b>\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062a\u062d\u0636\u064a\u0631:</b> ${escapeHtml(instructions.join(" - ") || "-")}</div>
      </div>
      <div class="card-actions">
        ${recipe.ideaOnly ? `<span>\u0644\u064a\u0633\u062a \u0644\u0647\u0627 \u0648\u0635\u0641\u0629 \u0645\u0648\u062b\u0642\u0629 \u0623\u0648 \u062e\u0637\u0648\u0627\u062a \u0645\u0635\u062f\u0631\u064a\u0629</span>` : `<button class="btn btn-primary" data-view="${escapeHtml(recipe._id)}">\u0634\u0648\u0641\u064a \u0627\u0644\u0648\u0635\u0641\u0629</button>
        <button class="btn btn-outline" data-favorite="${escapeHtml(recipe._id)}">${isFavorite(recipe._id) ? "\u0625\u0632\u0627\u0644\u0629 \u2665" : "\u062d\u0641\u0638 \u2661"}</button>`}
      </div>
    </div>
  </article>`;
}

function renderRecipeLists() {
  currentResults = keepArabicNamedRecipes(currentResults);
  nearResultsData = keepArabicNamedRecipes(nearResultsData).filter(recipe => recipe.matchedCount > 0 && recipe.matchedCount < recipe.requiredCount);
  strongResults.innerHTML = currentResults.map(item => recipeCard(item)).join("");
  nearResults.innerHTML = nearResultsData.map(item => recipeCard(item)).join("");
  nearSection.classList.toggle("hidden", nearResultsData.length === 0);

  [strongResults, nearResults].forEach(container => container.querySelectorAll("[data-favorite]").forEach(button => {
    button.addEventListener("click", () => {
      const recipe = [...currentResults, ...nearResultsData].find(item => item._id === button.dataset.favorite)
        || favorites.find(item => item._id === button.dataset.favorite);
      if (recipe) toggleFavorite(recipe);
    });
  }));
  [strongResults, nearResults].forEach(container => container.querySelectorAll("[data-view]").forEach(button => {
    button.addEventListener("click", () => openRecipe(button.dataset.view));
  }));
  updateResultCounts();
}

function proteinLabel(protein) {
  const labels = { chicken: "\u0641\u0631\u0627\u062e", beef: "\u0644\u062d\u0645\u0629", meat: "\u0644\u062d\u0645\u0629", egg: "\u0628\u064a\u0636", pigeon: "\u062d\u0645\u0627\u0645", shrimp: "\u062c\u0645\u0628\u0631\u064a", seafood: "\u0645\u0623\u0643\u0648\u0644\u0627\u062a \u0628\u062d\u0631\u064a\u0629", fish: "\u0633\u0645\u0643", liver: "\u0643\u0628\u062f\u0629", sausage: "\u0633\u062c\u0642", pastrami: "\u0628\u0633\u0637\u0631\u0645\u0629", legumes: "\u0628\u0642\u0648\u0644\u064a\u0627\u062a", cheese: "\u062c\u0628\u0646\u0629", none: "\u063a\u064a\u0631 \u0645\u062d\u062f\u062f" };
  return labels[protein] || protein || "\u063a\u064a\u0631 \u0645\u062d\u062f\u062f";
}

async function generateAIRecipes(searchIngredients, category, requestId) {
  const searchKey = aiSearchKey(searchIngredients, category);
  const blockedUntil = aiQuotaBlockedSearches.get(searchKey) || 0;
  if (blockedUntil > Date.now() || aiRequestsInFlight.has(searchKey)) return;
  if (aiResultsCache.has(searchKey)) {
    const cachedRecipes = aiResultsCache.get(searchKey).map((recipe, index) => ({
      ...recipe,
      _id: `recipe-${requestId}-${index}`,
      _source: "gemini"
    }));
    integrateRecipeResults(cachedRecipes, searchIngredients);
    renderRecipeLists();
    return;
  }
  aiQuotaBlockedSearches.delete(searchKey);
  aiRequestsInFlight.add(searchKey);

  try {
    const response = await fetch(AI_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ingredients: [...searchIngredients], category })
    });
    const data = await response.json();
    if (response.status === 429) {
      aiQuotaBlockedSearches.set(searchKey, Date.now() + 24 * 60 * 60 * 1000);
      showToast("وصلنا للحد اليومي المجاني للذكاء الاصطناعي. جربي تاني لاحقًا.");
      if (requestId === searchRequestId) {
        resultsMessage.textContent = "وصلنا للحد اليومي المجاني للذكاء الاصطناعي. وصفات قاعدة البيانات ظاهرة، جربي مرة تانية بكرة.";
      }
      return;
    }
    if (requestId !== searchRequestId) return;
    if (!response.ok) throw new Error("Some recipes could not be loaded.");
    const recipes = Array.isArray(data.recipes) ? data.recipes.filter(recipe => recipe && typeof recipe === "object") : [];
    aiResultsCache.set(searchKey, recipes);
    const mappedRecipes = recipes.map((recipe, index) => {
      const ingredientMatch = window.IngredientMatcher.matchRecipeIngredients(recipe.ingredients, searchIngredients);
      return {
        ...recipe,
        ...ingredientMatch,
        _id: `recipe-${requestId}-${index}`,
        _source: "gemini",
        imageUrl: recipe.imageUrl || ""
      };
    }).filter(recipe => recipe.requiredCount > 0 && recipe.matchedCount === recipe.requiredCount);
    integrateRecipeResults(mappedRecipes, searchIngredients);
    resultsCount.textContent = `${currentResults.length} \u0648\u0635\u0641\u0629`;
    resultsMessage.textContent = `${currentResults.length} \u0648\u0635\u0641\u0629 \u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0645\u0643\u0648\u0646\u0627\u062a\u0643.`;
    renderRecipeLists();
  } catch (error) {
    if (requestId === searchRequestId) showToast("\u062a\u0639\u0630\u0631 \u062a\u062d\u0645\u064a\u0644 \u0628\u0639\u0636 \u0627\u0644\u0648\u0635\u0641\u0627\u062a.");
  } finally {
    aiRequestsInFlight.delete(searchKey);
  }
}

async function loadMealDbRecipes(searchIngredients, category, requestId) {
  try {
    const response = await fetch(MEALDB_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ingredients: searchIngredients, category })
    });
    if (!response.ok) throw new Error("TheMealDB request failed.");
    const data = await response.json();
    if (requestId !== searchRequestId) return;

    const recipes = Array.isArray(data.recipes)
      ? data.recipes.filter(recipe => recipe && recipe._source === "mealdb")
      : [];
    integrateRecipeResults(recipes, searchIngredients);
    resultsCount.textContent = `${currentResults.length} وصفة مناسبة`;
    renderRecipeLists();
  } catch (error) {
    // The external source is optional; keep MongoDB and Gemini results intact.
    if (requestId === searchRequestId) {
      console.warn("TheMealDB recipes could not be loaded.", error.message);
    }
  }
}

async function loadFifiRecipes(searchIngredients, category, requestId) {
  try {
    const response = await fetch(FIFI_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ingredients: searchIngredients, category })
    });
    if (!response.ok) throw new Error("Fifi Recipes request failed.");
    const data = await response.json();
    if (requestId !== searchRequestId) return;

    const recipes = Array.isArray(data.recipes)
      ? data.recipes.filter(recipe => recipe && recipe._source === "fifi")
      : [];
    integrateRecipeResults(recipes, searchIngredients);
    resultsCount.textContent = `${currentResults.length} وصفة مناسبة`;
    renderRecipeLists();
  } catch (error) {
    if (requestId === searchRequestId) console.warn("Fifi Recipes could not be loaded.", error.message);
  }
}

function renderFavorites() {
  const visibleFavorites = keepArabicNamedRecipes(favorites);
  favoritesGrid.innerHTML = visibleFavorites.map(recipe => recipeCard(recipe)).join("");
  favoritesEmpty.classList.toggle("hidden", visibleFavorites.length > 0);
  favoritesGrid.querySelectorAll("[data-favorite]").forEach(button => {
    button.addEventListener("click", () => {
      const recipe = favorites.find(item => item._id === button.dataset.favorite);
      if (recipe) toggleFavorite(recipe);
    });
  });
  favoritesGrid.querySelectorAll("[data-view]").forEach(button => {
    button.addEventListener("click", () => openRecipe(button.dataset.view));
  });
}

async function searchRecipes() {
  addIngredientsFromInput();

  if (!ingredients.length) {
    showToast("ضيفي مكون واحد على الأقل الأول");
    return;
  }

  const submittedIngredients = [...ingredients];
  const submittedCategory = categoryFilter.value;
  const requestId = ++searchRequestId;

  searchButton.disabled = true;
  searchButton.textContent = "بندورلك على وصفات...";

  resultsMessage.classList.remove("hidden");
  resultsMessage.textContent = "جاري البحث في وصفات قاعدة البيانات...";

  try {
    const response = await fetch(`${API_URL}/search`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ingredients,
        category: categoryFilter.value
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "تعذر البحث");
    }

    // نستقبل كل الوصفات المناسبة للبروتين،
    // حتى لو نسبة تطابق المكونات أقل من 100%.
    currentResults = [];
    nearResultsData = [];
    integrateRecipeResults([...(data.strongMatches || []), ...(data.nearMatches || [])]
      .map(recipe => ({ ...recipe, _source: "mongodb" })), submittedIngredients);

    const count = currentResults.length;

    resultsCount.textContent = `${count} وصفة مناسبة`;

    if (count === 0) {
      resultsMessage.textContent =
        "ملقيناش وصفات مناسبة للمكونات دي. جربي نوع مكون مختلف.";
    } else {
      resultsMessage.textContent =
        `لقينا ${count} وصفة مناسبة ليكي ❤️`;

      if (data.detectedProtein?.length) {
        resultsMessage.textContent +=
          " مع الحفاظ على نوع البروتين الأساسي اللي اخترتيه.";
      }
    }

    renderRecipeLists();

    void Promise.all([
      loadMealDbRecipes(submittedIngredients, submittedCategory, requestId),
      loadFifiRecipes(submittedIngredients, submittedCategory, requestId)
    ]).then(() => {
      if (requestId !== searchRequestId) return undefined;
      appendLocalRecipeIdeas(submittedIngredients);
      renderRecipeLists();
      resultsMessage.textContent = currentResults.length
        ? `${currentResults.length} \u0648\u0635\u0641\u0629 \u0645\u0637\u0627\u0628\u0642\u0629${nearResultsData.length ? ` \u0648${nearResultsData.length} \u0627\u0642\u062a\u0631\u0627\u062d \u0642\u0631\u064a\u0628` : ""}.`
        : nearResultsData.length
          ? `\u0645\u0641\u064a\u0634 \u0648\u0635\u0641\u0629 \u0645\u0637\u0627\u0628\u0642\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644\u060c \u0628\u0633 \u062f\u064a \u0648\u0635\u0641\u0627\u062a \u0648\u0623\u0641\u0643\u0627\u0631 \u0642\u0631\u064a\u0628\u0629.`
          : "\u0645\u0644\u0642\u064a\u0646\u0627\u0634 \u0648\u0635\u0641\u0627\u062a \u0623\u0648 \u0623\u0641\u0643\u0627\u0631\u064b\u0627 \u0645\u0631\u062a\u0628\u0637\u0629 \u0628\u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062a \u0627\u0644\u0645\u062f\u062e\u0644\u0629.";
      if (requestId === searchRequestId && !currentResults.length && !nearResultsData.length) {
        return generateAIRecipes(submittedIngredients, submittedCategory, requestId);
      }
      return undefined;
    });

    document.getElementById("resultsSection").scrollIntoView({
      behavior: "smooth"
    });

  } catch (error) {
    resultsMessage.textContent =
      `${error.message}. اتأكدي إن السيرفر شغال وإن قاعدة البيانات متوصلة.`;

    showToast("في مشكلة في الاتصال بالسيرفر");

  } finally {
    searchButton.disabled = false;
    searchButton.innerHTML =
      'اعرض الوصفات المناسبة <span>⌕</span>';
  }
}







async function openRecipe(id) {
  try {
    const selectedRecipe = [...currentResults, ...nearResultsData, ...favorites].find(item => item._id === id);
    let recipe = selectedRecipe;
    if (!recipe || !["gemini", "mealdb", "fifi"].includes(recipe._source)) {
      const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`);
      if (!response.ok) throw new Error("\u062a\u0639\u0630\u0631 \u062a\u062d\u0645\u064a\u0644 \u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0648\u0635\u0641\u0629");
      recipe = await response.json();
      recipe._source = "mongodb";
    }
    if (!hasArabicDisplayedName(recipe)) {
      showToast("اسم الوصفة غير متوفر بالعربية.");
      return;
    }
    const recipeIngredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
    const ingredientsHtml = recipeIngredients.map(item => {
      if (typeof item === "string") return `<li>${escapeHtml(item)}</li>`;
      return `<li>${escapeHtml(item.nameAr || "")} ${item.nameEn ? `(${escapeHtml(item.nameEn)})` : ""} - ${escapeHtml(item.quantity || "")}</li>`;
    }).join("");
    const instructions = Array.isArray(recipe.instructionsAr) ? recipe.instructionsAr : [];
    const prepTime = recipe.prepTime ?? recipe.prepTimeMinutes ?? "-";
    const cookTime = recipe.cookTime ?? recipe.cookTimeMinutes ?? "-";
    const photoUrl = recipeImageUrl(recipe);
    modalContent.innerHTML = `
      ${photoUrl ? `<img class="detail-image" src="${escapeHtml(photoUrl)}" alt="${escapeHtml(recipe.nameAr)}" onerror="this.remove()">` : ""}
      ${recipePhotoCredit(recipe)}
      <h2 class="detail-title">${escapeHtml(recipe.nameAr)}</h2>
      ${recipe.nameEn ? `<div class="english-name">${escapeHtml(recipe.nameEn)}</div>` : ""}
      ${recipe.descriptionAr ? `<p>${escapeHtml(recipe.descriptionAr)}</p>` : ""}
      <div class="detail-meta">${prepTime != null ? `<span>\u062a\u062d\u0636\u064a\u0631: ${escapeHtml(prepTime)} \u062f\u0642\u064a\u0642\u0629</span>` : ""}${cookTime != null ? `<span>\u0637\u0647\u064a: ${escapeHtml(cookTime)} \u062f\u0642\u064a\u0642\u0629</span>` : ""}${recipe.servings ? `<span>\u062a\u0643\u0641\u064a ${escapeHtml(recipe.servings)} \u0623\u0641\u0631\u0627\u062f</span>` : ""}${recipe.mainProtein ? `<span>${escapeHtml(proteinLabel(recipe.mainProtein))}</span>` : ""}${recipe.region ? `<span>${escapeHtml(recipe.region)}</span>` : ""}</div>
      <div class="detail-block"><h4>\u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062a</h4><ul>${ingredientsHtml}</ul></div>
      <div class="detail-block"><h4>\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062a\u062d\u0636\u064a\u0631</h4><ol>${instructions.map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol></div>
      <button class="btn btn-primary" id="modalFavorite">${isFavorite(recipe._id) ? "\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u0641\u0636\u0644\u0629" : "\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0645\u0641\u0636\u0644\u0629"}</button>`;
    document.getElementById("modalFavorite").addEventListener("click", () => toggleFavorite(recipe));
    recipeModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  } catch (error) { showToast(error.message); }
}

function closeModal() {
  recipeModal.classList.add("hidden");
  document.body.style.overflow = "";
}

document.getElementById("addIngredient").addEventListener("click", addIngredientsFromInput);
ingredientInput.addEventListener("keydown", event => { if (event.key === "Enter") addIngredientsFromInput(); });
ingredientChips.addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (button) { ingredients.splice(Number(button.dataset.remove), 1); renderChips(); }
});
searchButton.addEventListener("click", searchRecipes);
document.getElementById("modalClose").addEventListener("click", closeModal);
recipeModal.addEventListener("click", event => { if (event.target === recipeModal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    window.location.href = `category.html?name=${encodeURIComponent(card.dataset.category)}`;
  });
});
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("navLinks").classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(link => link.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open")));

renderChips();
updateFavoriteCount();
renderFavorites();

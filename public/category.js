
const API_URL = "/api/recipes";

const categoryRecipes = document.getElementById("categoryRecipes");
const categoryTitle = document.getElementById("categoryTitle");
const categoryDescription = document.getElementById("categoryDescription");
const recipesCount = document.getElementById("recipesCount");
const loadingMessage = document.getElementById("loadingMessage");
const emptyMessage = document.getElementById("emptyMessage");

const recipeModal = document.getElementById("recipeModal");
const modalContent = document.getElementById("modalContent");

let favorites = JSON.parse(
  localStorage.getItem("whatCanICookFavorites") || "[]"
);

const categories = {
  "Breakfast": {
    title: "وصفات الفطار 🍳",
    description: "ابدئي يومك بأفكار فطار مصرية لذيذة."
  },
  "Rice & Pasta": {
    title: "الأرز والمكرونة 🍚",
    description: "أطباق متنوعة وسهلة من الأرز والمكرونة."
  },
  "Meat & Chicken": {
    title: "اللحوم والفراخ 🍗",
    description: "أفكار متنوعة للأطباق الرئيسية."
  },
  "Seafood": {
    title: "الأسماك والمأكولات البحرية 🐟",
    description: "وصفات بحرية بطعم مميز."
  },
  "Vegetables": {
    title: "الخضار والأكلات البيتية 🥘",
    description: "أكلات بيتية مصرية بطعم زمان."
  },
  "Mahshi": {
    title: "المحاشي 🍃",
    description: "أشهى وصفات المحاشي المصرية."
  },
  "Soups": {
    title: "الشوربات 🥣",
    description: "شوربات متنوعة ودافية."
  },
  "Regional": {
    title: "أكلات إقليمية 🧆",
    description: "اكتشفي أكلات من مختلف محافظات مصر."
  },
  "Desserts": {
    title: "الحلويات 🍮",
    description: "أفكار حلوة لكل الأوقات."
  },
  "Bread & Bakery": {
    title: "المخبوزات 🥖",
    description: "وصفات مخبوزات سهلة ولذيذة."
  },
  "Drinks & Seasonal": {
    title: "المشروبات والموسميات 🥤",
    description: "مشروبات وأفكار مناسبة لكل موسم."
  }
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function isFavorite(id) {
  return favorites.some(item => item._id === id);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function updateFavoriteCount() {
  const count = document.getElementById("favCount");
  if (count) count.textContent = favorites.length;
}

function toggleFavorite(recipe) {
  if (isFavorite(recipe._id)) {
    favorites = favorites.filter(item => item._id !== recipe._id);
    showToast("\u0627\u062a\u0634\u0627\u0644\u062a \u0645\u0646 \u0627\u0644\u0645\u0641\u0636\u0644\u0629");
  } else {
    favorites.push(recipe._source === "gemini" ? { ...recipe } : {
      _id: recipe._id, slug: recipe.slug, nameAr: recipe.nameAr, nameEn: recipe.nameEn,
      descriptionAr: recipe.descriptionAr, imageUrl: recipe.imageUrl,
      prepTime: recipe.prepTime, cookTime: recipe.cookTime, servings: recipe.servings
    });
    showToast("\u0627\u062a\u0636\u0627\u0641\u062a \u0644\u0644\u0645\u0641\u0636\u0644\u0629 \u2665");
  }
  localStorage.setItem("whatCanICookFavorites", JSON.stringify(favorites));
  updateFavoriteCount();
  renderRecipes();
}

function recipeImageUrl(recipe) {
  return window.resolveRecipePhoto(recipe).imageUrl;
}

function recipePhotoCredit(recipe) {
  const photo = window.resolveRecipePhoto(recipe);
  if (!photo.sourceUrl) return "";
  return `<span class="photo-credit">الصورة: <a href="${escapeHtml(photo.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(photo.attribution)}</a> · <a href="${escapeHtml(photo.licenseUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(photo.license)}</a></span>`;
}

function proteinLabel(protein) {
  const labels = { chicken: "\u0641\u0631\u0627\u062e", beef: "\u0644\u062d\u0645\u0629", meat: "\u0644\u062d\u0645\u0629", egg: "\u0628\u064a\u0636", fish: "\u0633\u0645\u0643", seafood: "\u0645\u0623\u0643\u0648\u0644\u0627\u062a \u0628\u062d\u0631\u064a\u0629", shrimp: "\u062c\u0645\u0628\u0631\u064a", none: "\u063a\u064a\u0631 \u0645\u062d\u062f\u062f" };
  return labels[protein] || protein || "";
}

function recipeCard(recipe) {
  const photoUrl = recipeImageUrl(recipe);
  const prepTime = recipe.prepTime ?? recipe.prepTimeMinutes ?? 0;
  const cookTime = recipe.cookTime ?? recipe.cookTimeMinutes ?? 0;
  return `<article class="recipe-card">
    <div class="card-image">
      ${photoUrl ? `<img src="${escapeHtml(photoUrl)}" alt="${escapeHtml(recipe.nameAr)}" loading="lazy" onerror="this.remove()">` : ""}
      ${recipePhotoCredit(recipe)}
      <button class="fav-button ${isFavorite(recipe._id) ? "active" : ""}" data-favorite="${escapeHtml(recipe._id)}" aria-label="\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0645\u0641\u0636\u0644\u0629">${isFavorite(recipe._id) ? "&#9829;" : "&#9825;"}</button>
    </div>
    <div class="card-body">
      <h3>${escapeHtml(recipe.nameAr || "\u0648\u0635\u0641\u0629 \u062c\u062f\u064a\u062f\u0629")}</h3>
      ${recipe.nameEn ? `<div class="english-name">${escapeHtml(recipe.nameEn)}</div>` : ""}
      <p class="card-description">${escapeHtml(recipe.descriptionAr || "")}</p>
      <div class="card-meta"><span>\u062a\u062d\u0636\u064a\u0631: ${escapeHtml(prepTime)} \u062f\u0642\u064a\u0642\u0629</span><span>\u0637\u0647\u064a: ${escapeHtml(cookTime)} \u062f\u0642\u064a\u0642\u0629</span>${recipe.mainProtein ? `<span>${escapeHtml(proteinLabel(recipe.mainProtein))}</span>` : ""}</div>
      <div class="card-actions">
        <button class="btn btn-primary" data-view="${escapeHtml(recipe._id)}">\u0634\u0648\u0641\u064a \u0627\u0644\u0648\u0635\u0641\u0629</button>
        <button class="btn btn-outline" data-favorite="${escapeHtml(recipe._id)}">${isFavorite(recipe._id) ? "\u0625\u0632\u0627\u0644\u0629 \u2665" : "\u062d\u0641\u0638 \u2661"}</button>
      </div>
    </div>
  </article>`;
}

let recipes = [];

function renderRecipes() {
  categoryRecipes.innerHTML = recipes
    .map(recipe => recipeCard(recipe))
    .join("");

  categoryRecipes.querySelectorAll("[data-favorite]").forEach(button => {
    button.addEventListener("click", () => {
      const recipe = recipes.find(
        item => item._id === button.dataset.favorite
      );

      if (recipe) {
        toggleFavorite(recipe);
      }
    });
  });

  categoryRecipes.querySelectorAll("[data-view]").forEach(button => {
    button.addEventListener("click", () => {
      openRecipe(button.dataset.view);
    });
  });
}

async function loadCategory() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("name");

  if (!category || !categories[category]) {
    categoryTitle.textContent = "\u0627\u0644\u062a\u0635\u0646\u064a\u0641 \u063a\u064a\u0631 \u0645\u0648\u062c\u0648\u062f";
    categoryDescription.textContent = "\u0627\u0631\u062c\u0639 \u0644\u0644\u0631\u0626\u064a\u0633\u064a\u0629 \u0648\u0627\u062e\u062a\u0631 \u062a\u0635\u0646\u064a\u0641\u0627\u064b \u0635\u062d\u064a\u062d\u0627\u064b.";
    loadingMessage.classList.add("hidden");
    emptyMessage.classList.remove("hidden");
    return;
  }

  categoryTitle.textContent = categories[category].title;
  categoryDescription.textContent = categories[category].description;

  const databaseRequest = fetch(`${API_URL}?category=${encodeURIComponent(category)}`)
    .then(async response => {
      if (!response.ok) throw new Error("database");
      return response.json();
    });
  const aiRequest = fetch("/api/ai-recipes/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ingredients: [], category })
  }).then(async response => {
    if (!response.ok) throw new Error("generation");
    return response.json();
  });

  const [databaseResult, aiResult] = await Promise.allSettled([databaseRequest, aiRequest]);
  const databaseRecipes = databaseResult.status === "fulfilled" && Array.isArray(databaseResult.value.recipes)
    ? databaseResult.value.recipes.map(recipe => ({ ...recipe, _source: "mongodb" }))
    : [];
  const generatedRecipes = aiResult.status === "fulfilled" && Array.isArray(aiResult.value.recipes)
    ? aiResult.value.recipes.filter(recipe => recipe && typeof recipe === "object").map((recipe, index) => ({
      ...recipe,
      _id: `recipe-${Date.now()}-${index}`,
      _source: "gemini",
      imageUrl: recipe.imageUrl || ""
    }))
    : [];

  recipes = [...databaseRecipes, ...generatedRecipes];
  loadingMessage.classList.add("hidden");
  recipesCount.textContent = `${recipes.length} \u0648\u0635\u0641\u0629`;

  if (databaseResult.status === "rejected" || aiResult.status === "rejected") {
    showToast("\u062a\u0639\u0630\u0631 \u062a\u062d\u0645\u064a\u0644 \u0628\u0639\u0636 \u0627\u0644\u0648\u0635\u0641\u0627\u062a.");
  }

  if (!recipes.length) {
    emptyMessage.classList.remove("hidden");
    return;
  }

  emptyMessage.classList.add("hidden");
  renderRecipes();
}

async function openRecipe(id) {
  try {
    let recipe = [...recipes, ...favorites].find(item => item._id === id);
    if (!recipe || recipe._source !== "gemini") {
      const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`);
      if (!response.ok) throw new Error("\u062a\u0639\u0630\u0631 \u062a\u062d\u0645\u064a\u0644 \u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0648\u0635\u0641\u0629.");
      recipe = await response.json();
      recipe._source = "mongodb";
    }

    const recipeIngredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
    const ingredientsHtml = recipeIngredients.map(item => {
      if (typeof item === "string") return `<li>${escapeHtml(item)}</li>`;
      return `<li>${escapeHtml(item.nameAr || "")} ${item.nameEn ? `(${escapeHtml(item.nameEn)})` : ""} - ${escapeHtml(item.quantity || "")}${item.required === false ? ` <small>\u0627\u062e\u062a\u064a\u0627\u0631\u064a</small>` : ""}</li>`;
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
      <div class="detail-meta"><span>\u062a\u062d\u0636\u064a\u0631: ${escapeHtml(prepTime)} \u062f\u0642\u064a\u0642\u0629</span><span>\u0637\u0647\u064a: ${escapeHtml(cookTime)} \u062f\u0642\u064a\u0642\u0629</span>${recipe.servings ? `<span>\u062a\u0643\u0641\u064a ${escapeHtml(recipe.servings)} \u0623\u0641\u0631\u0627\u062f</span>` : ""}${recipe.mainProtein ? `<span>${escapeHtml(proteinLabel(recipe.mainProtein))}</span>` : ""}</div>
      <div class="detail-block"><h4>\u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062a</h4><ul>${ingredientsHtml}</ul></div>
      <div class="detail-block"><h4>\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062a\u062d\u0636\u064a\u0631</h4><ol>${instructions.map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol></div>
      <button class="btn btn-primary" id="modalFavorite">${isFavorite(recipe._id) ? "\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u0641\u0636\u0644\u0629" : "\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0645\u0641\u0636\u0644\u0629"}</button>`;

    document.getElementById("modalFavorite").addEventListener("click", () => {
      toggleFavorite(recipe);
      document.getElementById("modalFavorite").textContent = isFavorite(recipe._id)
        ? "\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u0641\u0636\u0644\u0629"
        : "\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0645\u0641\u0636\u0644\u0629";
    });
    recipeModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  } catch (error) {
    showToast(error.message);
  }
}

function closeModal() {
  recipeModal.classList.add("hidden");
  document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeModal);

recipeModal.addEventListener("click", event => {
  if (event.target === recipeModal) {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});

updateFavoriteCount();
loadCategory();

document.getElementById("menuToggle")?.addEventListener("click", () => {
  document.getElementById("navLinks")?.classList.toggle("open");
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("navLinks")?.classList.remove("open"));
});

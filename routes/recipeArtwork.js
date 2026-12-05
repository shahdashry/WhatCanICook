const crypto = require("crypto");

const palettes = [
  ["#7d3f2d", "#e8a84c", "#f4d991"],
  ["#37634e", "#91ad67", "#f1d58a"],
  ["#a34d35", "#e58a4b", "#f2c979"],
  ["#405a79", "#7aa4a3", "#e8d6a6"],
  ["#774b71", "#c17880", "#f1cf93"]
];

function escapeXml(value) {
  return String(value || "").replace(/[&<>\"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&apos;"
  }[character]));
}

function artworkHash(recipe) {
  const identity = [
    recipe.slug,
    recipe.nameAr || recipe.name,
    recipe.category,
    recipe.mainProtein,
    ...(Array.isArray(recipe.ingredients) ? recipe.ingredients.map(item => typeof item === "string" ? item : item && item.nameAr || "") : [])
  ].join("|");
  return crypto.createHash("sha256").update(identity).digest();
}

function renderRecipeArtwork(recipe = {}) {
  const hash = artworkHash(recipe);
  const [deep, accent, light] = palettes[hash[0] % palettes.length];
  const rawTitle = String(recipe.nameAr || recipe.name || "وصفة مصرية");
  const title = escapeXml(rawTitle);
  const subtitle = escapeXml(recipe.categoryAr || recipe.category || "من المطبخ المصري");
  const category = String(recipe.category || "").toLowerCase();
  const protein = String(recipe.mainProtein || "").toLowerCase();
  const ingredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
  const ingredientNames = ingredients
    .map(item => typeof item === "string" ? item : item && item.nameAr || "")
    .filter(Boolean)
    .slice(0, 5);
  const dishText = `${recipe.nameAr || recipe.name || ""} ${ingredientNames.join(" ")}`.toLowerCase();
  const motif = ["fish", "shrimp", "seafood"].includes(protein) || /سمك|جمبر|قريدس/.test(dishText) || category === "seafood"
    ? "fish"
    : category === "desserts" || /حلو|كيك|بسبوسة|كنافة|dessert|cake|sweet/.test(dishText)
      ? "sweet"
      : /مكرونة|نجرسكو|pasta|noodle/.test(dishText)
        ? "pasta"
        : /رز|أرز|rice/.test(dishText)
          ? "rice"
          : protein === "chicken" || /فراخ|دجاج|chicken/.test(dishText)
            ? "chicken"
            : category === "mahshi" || /محشي|mahshi/.test(dishText)
              ? "mahshi"
              : category === "vegetables" || /خضار|ملوخية|بامية|vegetable/.test(dishText)
                ? "vegetables"
                : category === "soups" || /شوربة|soup|broth/.test(dishText)
                  ? "soup"
                  : "stew";

  const food = {
    rice: `<ellipse cx="400" cy="310" rx="140" ry="68" fill="${light}"/><path d="M280 303q120-70 240 0-25 72-120 74-95-2-120-74" fill="${accent}"/><g fill="#fff1c4">${Array.from({ length: 16 }, (_, i) => `<ellipse cx="${315 + (i * 37) % 170}" cy="${294 + (i * 19) % 38}" rx="8" ry="3" transform="rotate(-20 ${315 + (i * 37) % 170} ${294 + (i * 19) % 38})"/>`).join("")}</g>`,
    pasta: `<path d="M285 278q18-60 50 0t50 0 50 0 50 0 50 0" fill="none" stroke="${accent}" stroke-width="24" stroke-linecap="round"/><path d="M300 312q18-60 50 0t50 0 50 0 50 0 50 0" fill="none" stroke="${light}" stroke-width="20" stroke-linecap="round"/><circle cx="350" cy="274" r="10" fill="#ba4b32"/><circle cx="437" cy="300" r="12" fill="#ba4b32"/><circle cx="492" cy="270" r="9" fill="#ba4b32"/>`,
    fish: `<path d="M295 307q75-88 165-10-70 95-165 10m155-10 70-48-12 58 12 50-70-50" fill="${accent}"/><circle cx="330" cy="298" r="6" fill="${deep}"/><path d="M360 286q35 20 0 42m35-54q35 22 0 52" fill="none" stroke="${light}" stroke-width="8" stroke-linecap="round"/>`,
    sweet: `<path d="M298 330l28-110h150l28 110q-8 30-103 30t-103-30" fill="${accent}"/><path d="M320 246q38 30 76 0t76 0" fill="none" stroke="${light}" stroke-width="15" stroke-linecap="round"/><circle cx="375" cy="281" r="10" fill="#bd493f"/><circle cx="421" cy="286" r="10" fill="#bd493f"/><circle cx="398" cy="260" r="9" fill="#56804f"/>`,
    chicken: `<path d="M330 274q12-60 65-42 48 14 48 62 0 43-43 56-52 16-73-29-14-24 3-47" fill="${accent}"/><path d="M424 314q44-33 75-3l26 23-28 22q-31-25-62-7" fill="${light}"/><circle cx="362" cy="268" r="10" fill="#e9bd83"/><path d="M298 344q25-24 50 0t50 0" fill="none" stroke="#5e8755" stroke-width="13"/>`,
    mahshi: `<g fill="${accent}" stroke="${deep}" stroke-width="5"><ellipse cx="345" cy="286" rx="28" ry="55" transform="rotate(-26 345 286)"/><ellipse cx="400" cy="275" rx="28" ry="55" transform="rotate(8 400 275)"/><ellipse cx="453" cy="288" rx="28" ry="55" transform="rotate(28 453 288)"/></g><path d="M335 290l20 30m33-56 22 37m30-20 19 31" stroke="${light}" stroke-width="8" stroke-linecap="round"/>`,
    vegetables: `<g fill="${accent}"><circle cx="350" cy="294" r="43"/><circle cx="415" cy="270" r="44"/><circle cx="458" cy="321" r="39"/></g><path d="M350 249q-4-30 20-41m39 18q0-32 24-43m22 102q12-25 36-25" fill="none" stroke="#548653" stroke-width="13" stroke-linecap="round"/><g fill="${light}"><circle cx="336" cy="284" r="8"/><circle cx="402" cy="264" r="8"/><circle cx="451" cy="314" r="8"/></g>`,
    soup: `<path d="M280 282h240q-12 89-120 96-108-7-120-96" fill="${accent}"/><ellipse cx="400" cy="282" rx="120" ry="27" fill="${light}"/><g fill="#6b9a61"><circle cx="354" cy="280" r="10"/><circle cx="405" cy="273" r="9"/><circle cx="447" cy="285" r="11"/></g><path d="M360 235q-16-28 0-49m43 49q-16-28 0-49m43 49q-16-28 0-49" fill="none" stroke="#fff8e9" stroke-width="7" stroke-linecap="round"/>`,
    stew: `<ellipse cx="400" cy="300" rx="125" ry="61" fill="${accent}"/><g fill="${light}"><rect x="330" y="267" width="44" height="34" rx="10" transform="rotate(-15 330 267)"/><rect x="395" y="302" width="48" height="35" rx="10" transform="rotate(12 395 302)"/><rect x="443" y="264" width="40" height="32" rx="10" transform="rotate(18 443 264)"/></g><circle cx="377" cy="315" r="9" fill="#56804f"/><circle cx="464" cy="311" r="8" fill="#56804f"/>`
  }[motif];

  const chips = ingredientNames.slice(0, 3).map((name, index) => {
    const safeName = escapeXml(name.slice(0, 13));
    const x = 126 + index * 150;
    return `<rect x="${x}" y="420" width="138" height="35" rx="17" fill="#fffaf0" fill-opacity=".9"/><text x="${x + 69}" y="443" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#46352d" direction="rtl">${safeName}</text>`;
  }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" role="img" aria-label="${title}" direction="rtl"><defs><linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${deep}"/><stop offset="1" stop-color="${accent}"/></linearGradient><pattern id="grain" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="4" cy="7" r="1.5" fill="#fff" opacity=".12"/><circle cx="23" cy="25" r="1" fill="#fff" opacity=".11"/></pattern></defs><rect width="800" height="500" rx="30" fill="url(#bg)"/><rect width="800" height="500" rx="30" fill="url(#grain)"/><circle cx="400" cy="300" r="164" fill="#fff" opacity=".12"/><ellipse cx="400" cy="315" rx="157" ry="91" fill="#4a3328" opacity=".2"/><ellipse cx="400" cy="294" rx="157" ry="91" fill="#fffaf0"/><ellipse cx="400" cy="294" rx="140" ry="75" fill="#eadcc5"/>${food}<text x="400" y="82" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#fff7e9" direction="rtl">${subtitle}</text><text x="400" y="397" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" font-weight="700" fill="#fff" direction="rtl">${escapeXml(rawTitle.slice(0, 28))}</text>${chips}</svg>`;
}

function buildAIArtworkUrl(recipe) {
  const params = new URLSearchParams({
    name: recipe.nameAr || recipe.name || "وصفة مصرية",
    category: recipe.category || "",
    protein: recipe.mainProtein || "",
    ingredients: (Array.isArray(recipe.ingredients) ? recipe.ingredients : [])
      .map(item => typeof item === "string" ? item : item && item.nameAr || "")
      .filter(Boolean)
      .slice(0, 5)
      .join(", ")
  });
  return `/api/ai-recipes/image.svg?${params.toString()}`;
}

module.exports = { renderRecipeArtwork, buildAIArtworkUrl };

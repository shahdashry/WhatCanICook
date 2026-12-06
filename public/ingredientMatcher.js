(function attachIngredientMatcher(root, factory) {
  const matcher = factory();
  if (typeof module === "object" && module.exports) module.exports = matcher;
  if (root) root.IngredientMatcher = matcher;
})(typeof globalThis !== "undefined" ? globalThis : this, function createIngredientMatcher() {
  const ALIAS_GROUPS = {
    onion: ["\u0628\u0635\u0644", "\u0628\u0635\u0644\u0629", "\u0628\u0635\u0644\u0627\u062a", "onion", "onions"],
    meat: ["\u0644\u062d\u0645", "\u0644\u062d\u0645\u0629", "\u0644\u062d\u0645\u0647", "\u0644\u062d\u0648\u0645", "\u0644\u062d\u0645 \u0645\u0641\u0631\u0648\u0645", "\u0644\u062d\u0645\u0629 \u0645\u0641\u0631\u0648\u0645\u0629", "\u0644\u062d\u0645 \u0628\u0642\u0631\u064a", "\u0644\u062d\u0645 \u0628\u0642\u0631", "meat", "beef", "minced beef", "ground beef", "veal", "lamb"],
    chicken: ["\u0641\u0631\u0627\u062e", "\u0641\u0631\u062e\u0629", "\u062f\u062c\u0627\u062c", "\u062f\u062c\u0627\u062c\u0629", "\u062f\u062c\u0627\u062c\u0627\u062a", "chicken", "chickens", "chicken breast", "chicken breasts", "chicken thigh", "chicken thighs"],
    mushroom: ["\u0645\u0634\u0631\u0648\u0645", "\u0641\u0637\u0631", "mushroom", "mushrooms"],
    pasta: ["\u0645\u0643\u0631\u0648\u0646\u0629", "\u0645\u0639\u0643\u0631\u0648\u0646\u0629", "\u0645\u0643\u0631\u0648\u0646\u0647", "\u0645\u0639\u0643\u0631\u0648\u0646\u0647", "\u0628\u0627\u0633\u062a\u0627", "pasta", "spaghetti", "macaroni", "penne", "linguine", "fettuccine", "orzo"],
    fish: ["\u0633\u0645\u0643", "\u0633\u0645\u0643\u0629", "\u0633\u0645\u0643\u0647", "\u0633\u0645\u0643 \u0641\u064a\u0644\u064a\u0647", "fish", "fish fillet", "fish fillets", "salmon", "tuna", "cod", "mackerel", "tilapia", "mullet"],
    rice: ["\u0623\u0631\u0632", "\u0631\u0632", "\u0623\u0631\u0632 \u0645\u0635\u0631\u064a", "\u0623\u0631\u0632 \u0623\u0628\u064a\u0636", "rice", "white rice", "brown rice", "basmati rice"]
  };
  function normalize(value) {
    return String(value || "")
      .toLocaleLowerCase()
      .normalize("NFKC")
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/ـ/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  const NORMALIZED_GROUPS = Object.fromEntries(Object.entries(ALIAS_GROUPS).map(([key, values]) => [
    key,
    [...new Set(values.map(normalize).filter(Boolean))]
  ]));
  const ALIAS_TO_KEY = new Map();
  for (const [key, values] of Object.entries(NORMALIZED_GROUPS)) {
    for (const value of values) ALIAS_TO_KEY.set(value, key);
  }

  function canonicalKey(value) {
    return ALIAS_TO_KEY.get(normalize(value)) || null;
  }

  function phraseOccurs(text, phrase) {
    const normalizedText = normalize(text);
    const normalizedPhrase = normalize(phrase);
    if (!normalizedText || !normalizedPhrase) return false;
    return (` ${normalizedText} `).includes(` ${normalizedPhrase} `);
  }

  function aliasesFor(value) {
    const normalized = normalize(value);
    const key = ALIAS_TO_KEY.get(normalized);
    return key ? NORMALIZED_GROUPS[key] : [normalized].filter(Boolean);
  }

  function ingredientNames(item) {
    if (typeof item === "string" || typeof item === "number") return [String(item)];
    if (!item || typeof item !== "object") return [];
    return [item.nameAr, item.nameEn, item.name, ...(Array.isArray(item.aliases) ? item.aliases : [])]
      .filter(value => typeof value === "string" && value.trim());
  }

  function matchesIngredientName(actualName, requestedName) {
    const actual = normalize(actualName);
    if (!actual) return false;
    const key = ALIAS_TO_KEY.get(normalize(requestedName));
    const indirectTerms = ["stock", "broth", "bouillon", "sauce", "powder", "مرق", "شوربة", "صلصة", "بودرة"];
    if (["meat", "chicken", "fish", "pasta"].includes(key) && indirectTerms.some(term => phraseOccurs(actual, term))) return false;
    return aliasesFor(requestedName).some(alias => phraseOccurs(actual, alias));
  }

  function prepareSearchTerms(values) {
    const inputs = Array.isArray(values) ? values : [];
    const seen = new Set();
    const terms = [];
    for (const value of inputs) {
      const input = String(value || "").trim();
      const normalized = normalize(input);
      if (!normalized) continue;
      const key = ALIAS_TO_KEY.get(normalized) || normalized;
      if (seen.has(key)) continue;
      seen.add(key);
      terms.push({ input, normalized, key });
    }
    return terms;
  }

  // Basics we assume every kitchen has, so users don't have to type them
  // (salt, black pepper, water and cooking oil appear in almost every recipe).
  const PANTRY_STAPLES = new Set([
    "ملح", "salt",
    "فلفل أسود", "black pepper",
    "ماء", "مياه", "water",
    "زيت", "زيت نباتي", "oil", "vegetable oil"
  ].map(normalize));

  // A recipe is a "near match" when you lack at most this many of its ingredients
  // (most recipes need 4-5 ingredients beyond the pantry basics).
  const NEAR_MATCH_MAX_MISSING = 3;

  function primaryNames(item) {
    if (typeof item === "string" || typeof item === "number") return [String(item)];
    if (!item || typeof item !== "object") return [];
    return [item.nameAr, item.nameEn, item.name].filter(value => typeof value === "string" && value.trim());
  }

  function isPantryStaple(item) {
    const names = primaryNames(item);
    return names.length > 0 && names.some(name => PANTRY_STAPLES.has(normalize(name)));
  }

  function isOptionalIngredient(item) {
    return !!item && typeof item === "object" && item.required === false;
  }

  function displayName(item) {
    return primaryNames(item)[0] || "";
  }

  function itemMatchesTerm(item, term) {
    const names = ingredientNames(item);
    const itemText = normalize(names.join(" "));
    const key = ALIAS_TO_KEY.get(term.normalized);
    if (key === "fish" && ["herring", "رنجه", "فسيخ", "fesikh"].some(value => phraseOccurs(itemText, value))) return false;
    return names.some(name => matchesIngredientName(name, term.input));
  }

  // Recipe-centric matching: "can I cook this with what I have?"
  //  - requiredCount      = ingredients the recipe really needs (no pantry staples, no optional ones)
  //  - matchedIngredients = needed ingredients the user HAS
  //  - missingIngredients = needed ingredients the user LACKS
  //  - isMatch            = nothing is missing
  //  - usedCount          = how many of the user's typed ingredients the recipe actually uses
  function matchRecipeIngredients(actualIngredients, requestedIngredients) {
    const terms = prepareSearchTerms(requestedIngredients);
    const needed = (Array.isArray(actualIngredients) ? actualIngredients : [])
      .filter(item => ingredientNames(item).length > 0 && !isOptionalIngredient(item) && !isPantryStaple(item));
    const matched = [];
    const missing = [];
    const usedKeys = new Set();
    for (const item of needed) {
      const hits = terms.filter(term => itemMatchesTerm(item, term));
      if (hits.length) {
        matched.push(item);
        hits.forEach(term => usedKeys.add(term.key));
      } else {
        missing.push(item);
      }
    }
    const result = {
      matchedIngredients: matched.map(displayName),
      matchedCount: matched.length,
      requiredCount: needed.length,
      missingIngredients: missing.map(displayName),
      percentage: needed.length ? Math.round((matched.length / needed.length) * 100) : 0,
      usedCount: usedKeys.size,
      requestedCount: terms.length,
      isMatch: needed.length > 0 && missing.length === 0
    };
    result.isNear = isNearMatch(result);
    return result;
  }

  function isNearMatch(match) {
    if (!match || !(match.requiredCount > 0) || !(match.matchedCount > 0)) return false;
    const missingCount = match.requiredCount - match.matchedCount;
    return missingCount > 0 && missingCount <= NEAR_MATCH_MAX_MISSING;
  }

  function variantsFor(value) {
    return aliasesFor(value);
  }

  return { normalize, canonicalKey, aliasesFor, variantsFor, ingredientNames, matchesIngredientName, prepareSearchTerms, matchRecipeIngredients, isNearMatch, isPantryStaple };
});

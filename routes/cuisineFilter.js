// Search visibility depends only on the language of the displayed recipe name.
// Recipe instructions, ingredients, images, and cuisine metadata are irrelevant.
function hasArabicName(recipe) {
  const displayedName = String(recipe && recipe.nameAr || "");
  return Array.from(displayedName).some(character =>
    /\p{Script=Arabic}/u.test(character) && /\p{Letter}/u.test(character)
  );
}

function filterRecipes(recipes, namePredicate = hasArabicName) {
  const included = [];
  let excludedNameWithoutArabic = 0;
  for (const recipe of recipes || []) {
    if (namePredicate(recipe)) included.push(recipe);
    else excludedNameWithoutArabic++;
  }

  return {
    recipes: included,
    nameFilterStats: {
      reviewed: (recipes || []).length,
      included: included.length,
      excludedNameWithoutArabic
    }
  };
}

module.exports = { hasArabicName, filterRecipes };

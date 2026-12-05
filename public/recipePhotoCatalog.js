// Curated real food photographs. Each entry is keyed by a stable recipe slug
// and keeps source and license metadata alongside its local image URL.
(() => {
  const record = (slug, file, author, license, licenseUrl, changes = "Wikimedia Commons thumbnail, maximum 1200px; no local edits") => ({
    imageUrl: `/images/food/${slug}.jpg`,
    provider: "Wikimedia Commons",
    attribution: author,
    sourceUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file).replace(/%20/g, "_")}`,
    license,
    licenseUrl,
    changes
  });
  const bySa4 = "https://creativecommons.org/licenses/by-sa/4.0/";
  const catalog = {
    "egyptian-koshari": record("egyptian-koshari", "Koshari.jpg", "Youmna9115", "CC0 1.0", "https://creativecommons.org/publicdomain/zero/1.0/"),
    "molokhia": record("molokhia", "EgyptianMolokheya.jpg", "Rakkalrast", "CC0 1.0", "https://creativecommons.org/publicdomain/zero/1.0/"),
    "basbousa": record("basbousa", "Basbosa.jpg", "Aseel zm", "CC BY-SA 4.0", bySa4),
    "stuffed-squash": record("stuffed-squash", "Mahshi.jpg", "Aseel zm", "CC BY-SA 4.0", bySa4),
    "macaroni-bechamel": record("macaroni-bechamel", "Macarona bechamel.jpg", "Zebi2424", "CC0 1.0", "https://creativecommons.org/publicdomain/zero/1.0/"),
    "egyptian-falafel": record("egyptian-falafel", "Egypt_falafel.jpg", "Mohammed khaleefa", "CC BY-SA 4.0", bySa4),
    "egyptian-hawawshi": record("egyptian-hawawshi", "Egyptian meatloaf.jpg", "Mkevy", "CC BY-SA 4.0", bySa4),
    "egyptian-fava-beans": record("egyptian-fava-beans", "Ful medames.jpg", "Zachbe", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"),
    "grilled-kofta": record("grilled-kofta", "Egyptian kofta.jpg", "Mkevy", "CC BY-SA 4.0", bySa4),
    "feteer-meshaltet": record("feteer-meshaltet", "Egyptian-feteer.jpg", "Turnopoems", "CC BY-SA 4.0", bySa4),
    "egyptian-kunafa": record("egyptian-kunafa", "Kunafa.jpg", "Serine Ben Brahim", "CC BY-SA 4.0", bySa4),
    "egyptian-baladi-bread": record("egyptian-baladi-bread", "Baladi bread.JPG", "Cairocamels B. Simpson", "Public domain", "https://commons.wikimedia.org/wiki/Commons:Licensing", "none"),
    "om-ali": record("om-ali", "Traditional Om Ali Dessert Served Warm with Nuts.jpg", "Rotana", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"),
    "alexandrian-liver": record("alexandrian-liver", "Kebda Iskandarani( Alexandria Liver) sandowichs.jpg", "Dalia fathallah", "CC BY-SA 4.0", bySa4),
    "stuffed-grape-leaves": record("stuffed-grape-leaves", "Mahshi.JPG", "Fadyatef", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/")
  };
  const normalize = value => String(value || "").toLocaleLowerCase().normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const aliases = new Map();
  const add = (slug, values) => values.forEach(value => aliases.set(normalize(value), slug));
  add("egyptian-koshari", ["كشري مصري", "كشري", "koshari", "kushari"]);
  add("molokhia", ["ملوخية", "molokhia", "molokheya"]);
  add("basbousa", ["بسبوسة", "بسبوسه", "basbousa"]);
  add("macaroni-bechamel", ["مكرونة بالبشاميل", "مكرونه بالبشاميل", "macaroni bechamel"]);
  add("egyptian-falafel", ["طعمية مصرية", "طعمية", "egyptian falafel"]);
  add("egyptian-hawawshi", ["حواوشي", "hawawshi"]);
  add("egyptian-fava-beans", ["فول مدمس", "فول", "ful medames"]);
  add("grilled-kofta", ["كفتة مشوية", "grilled kofta"]);
  add("stuffed-squash", ["محشي قرع", "محشي يقطين", "stuffed squash"]);
  add("feteer-meshaltet", ["فطير مشلتت", "feteer meshaltet"]);
  add("egyptian-kunafa", ["كنافة مصرية", "كنافة", "egyptian kunafa"]);
  add("egyptian-baladi-bread", ["عيش بلدي", "خبز بلدي", "baladi bread"]);
  add("om-ali", ["أم علي", "ام علي", "om ali", "umm ali"]);
  add("alexandrian-liver", ["كبدة إسكندراني", "كبدة اسكندراني", "alexandrian liver"]);
  add("stuffed-grape-leaves", ["ورق عنب محشي", "محشي ورق عنب", "stuffed grape leaves"]);
  const sourceIdAliases = new Map([
    ["fifi-leg-01", "egyptian-koshari"], ["fifi-leg-02", "egyptian-falafel"], ["fifi-pasta-01", "macaroni-bechamel"]
  ]);
  window.RECIPE_PHOTO_CATALOG = catalog;
  window.resolveRecipePhoto = recipe => {
    const slug = recipe && recipe.slug || "";
    const entry = catalog[slug] || catalog[sourceIdAliases.get(slug)] ||
      catalog[aliases.get(normalize(recipe && recipe.nameAr))] || catalog[aliases.get(normalize(recipe && recipe.nameEn))];
    return entry || { imageUrl: "", provider: "", attribution: "", sourceUrl: "", license: "", licenseUrl: "", changes: "none" };
  };
})();

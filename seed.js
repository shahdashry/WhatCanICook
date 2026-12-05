require("dotenv").config();
const mongoose = require("mongoose");
const Recipe = require("./models/Recipe");
const recipes = [
  {
    "slug": "egyptian-fava-beans",
    "nameAr": "فول مدمس",
    "nameEn": "Egyptian Fava Beans",
    "descriptionAr": "فول مدمس من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Fava Beans is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 15,
    "cookTime": 20,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "فول مدمس",
        "nameEn": "fava beans",
        "aliases": [
          "فول",
          "فول مدمس",
          "fava beans",
          "fava"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "legumes"
  },
  {
    "slug": "egyptian-falafel",
    "nameAr": "طعمية مصرية",
    "nameEn": "Egyptian Falafel",
    "descriptionAr": "طعمية مصرية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Falafel is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 20,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "حمص",
        "nameEn": "chickpeas",
        "aliases": [
          "حمص",
          "حمص الشام",
          "chickpeas"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "بقدونس",
        "nameEn": "parsley",
        "aliases": [
          "بقدونس",
          "parsley"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "legumes"
  },
  {
    "slug": "feteer-meshaltet",
    "nameAr": "فطير مشلتت",
    "nameEn": "Feteer Meshaltet",
    "descriptionAr": "فطير مشلتت من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Feteer Meshaltet is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 25,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "eggs-with-pastrami",
    "nameAr": "بيض بالبسطرمة",
    "nameEn": "Eggs with Pastrami",
    "descriptionAr": "بيض بالبسطرمة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Eggs with Pastrami is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 30,
    "cookTime": 50,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "بيض",
        "nameEn": "egg",
        "aliases": [
          "بيض",
          "بيضة",
          "بيضات",
          "egg",
          "eggs"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بسطرمة",
        "nameEn": "pastrami",
        "aliases": [
          "بسطرمة",
          "pastrami"
        ],
        "quantity": "100 جرام",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "egg"
  },
  {
    "slug": "egyptian-shakshuka",
    "nameAr": "شكشوكة مصرية",
    "nameEn": "Egyptian Shakshuka",
    "descriptionAr": "شكشوكة مصرية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Shakshuka is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 15,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "بيض",
        "nameEn": "egg",
        "aliases": [
          "بيض",
          "بيضة",
          "بيضات",
          "egg",
          "eggs"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "فلفل أخضر",
        "nameEn": "green pepper",
        "aliases": [
          "فلفل أخضر",
          "فلفل رومي",
          "فلفل حار",
          "green pepper",
          "bell pepper"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "egg"
  },
  {
    "slug": "fava-beans-with-eggs",
    "nameAr": "فول بالبيض",
    "nameEn": "Fava Beans with Eggs",
    "descriptionAr": "فول بالبيض من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Fava Beans with Eggs is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 20,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "فول مدمس",
        "nameEn": "fava beans",
        "aliases": [
          "فول",
          "فول مدمس",
          "fava beans",
          "fava"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "بيض",
        "nameEn": "egg",
        "aliases": [
          "بيض",
          "بيضة",
          "بيضات",
          "egg",
          "eggs"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "egg"
  },
  {
    "slug": "fava-beans-with-tahini",
    "nameAr": "فول بالطحينة",
    "nameEn": "Fava Beans with Tahini",
    "descriptionAr": "فول بالطحينة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Fava Beans with Tahini is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 25,
    "cookTime": 30,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "فول مدمس",
        "nameEn": "fava beans",
        "aliases": [
          "فول",
          "فول مدمس",
          "fava beans",
          "fava"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "طحينة",
        "nameEn": "tahini",
        "aliases": [
          "طحينة",
          "طحينيه",
          "tahini"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "legumes"
  },
  {
    "slug": "egyptian-fried-potatoes",
    "nameAr": "بطاطس محمرة",
    "nameEn": "Egyptian Fried Potatoes",
    "descriptionAr": "بطاطس محمرة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Fried Potatoes is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 30,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "بطاطس",
        "nameEn": "potato",
        "aliases": [
          "بطاطس",
          "بطاطا",
          "potato",
          "potatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "white-cheese-with-tomato",
    "nameAr": "جبنة بالطماطم",
    "nameEn": "White Cheese with Tomato",
    "descriptionAr": "جبنة بالطماطم من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "White Cheese with Tomato is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 15,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "جبنة",
        "nameEn": "cheese",
        "aliases": [
          "جبنة",
          "جبن",
          "جبنة بيضاء",
          "cheese"
        ],
        "quantity": "100 جرام",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "فلفل أخضر",
        "nameEn": "green pepper",
        "aliases": [
          "فلفل أخضر",
          "فلفل رومي",
          "فلفل حار",
          "green pepper",
          "bell pepper"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "cheese"
  },
  {
    "slug": "egyptian-eggah",
    "nameAr": "عجة مصرية",
    "nameEn": "Egyptian Eggah",
    "descriptionAr": "عجة مصرية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Eggah is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 20,
    "cookTime": 60,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "بيض",
        "nameEn": "egg",
        "aliases": [
          "بيض",
          "بيضة",
          "بيضات",
          "egg",
          "eggs"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "بقدونس",
        "nameEn": "parsley",
        "aliases": [
          "بقدونس",
          "parsley"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "egg"
  },
  {
    "slug": "cold-eggplant-salad",
    "nameAr": "مسقعة باردة",
    "nameEn": "Cold Eggplant Salad",
    "descriptionAr": "مسقعة باردة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Cold Eggplant Salad is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 25,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "باذنجان",
        "nameEn": "eggplant",
        "aliases": [
          "باذنجان",
          "بتنجان",
          "eggplant",
          "aubergine"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "خل",
        "nameEn": "vinegar",
        "aliases": [
          "خل",
          "خل أبيض",
          "vinegar"
        ],
        "quantity": "1 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "pickled-eggplant",
    "nameAr": "باذنجان مخلل",
    "nameEn": "Pickled Eggplant",
    "descriptionAr": "باذنجان مخلل من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Pickled Eggplant is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 30,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "باذنجان",
        "nameEn": "eggplant",
        "aliases": [
          "باذنجان",
          "بتنجان",
          "eggplant",
          "aubergine"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "خل",
        "nameEn": "vinegar",
        "aliases": [
          "خل",
          "خل أبيض",
          "vinegar"
        ],
        "quantity": "1 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "tahini-salad",
    "nameAr": "سلطة طحينة",
    "nameEn": "Tahini Salad",
    "descriptionAr": "سلطة طحينة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Tahini Salad is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 15,
    "cookTime": 40,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "طحينة",
        "nameEn": "tahini",
        "aliases": [
          "طحينة",
          "طحينيه",
          "tahini"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-baladi-salad",
    "nameAr": "سلطة بلدي",
    "nameEn": "Egyptian Baladi Salad",
    "descriptionAr": "سلطة بلدي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Baladi Salad is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 20,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "خيار",
        "nameEn": "cucumber",
        "aliases": [
          "خيار",
          "cucumber"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بقدونس",
        "nameEn": "parsley",
        "aliases": [
          "بقدونس",
          "parsley"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "lupini-beans",
    "nameAr": "ترمس",
    "nameEn": "Lupini Beans",
    "descriptionAr": "ترمس من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Lupini Beans is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Breakfast",
    "categoryAr": "فطار",
    "subcategory": "إفطار مصري",
    "region": null,
    "prepTime": 25,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "حمص",
        "nameEn": "chickpeas",
        "aliases": [
          "حمص",
          "حمص الشام",
          "chickpeas"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات واغسلي الخضروات جيدًا، ثم قطّعيها حسب الحاجة.",
      "سخّني الزيت أو الزبدة في طاسة على نار متوسطة، وأضيفي البصل والثوم إن وُجدا حتى تفوح رائحتهما.",
      "أضيفي المكونات الأساسية وقلّبيها، ثم تبّلي بالكمون والفلفل والملح.",
      "اتركي الخليط حتى تنضج المكونات وتتجانس النكهات، وقدّميه دافئًا مع العيش البلدي."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "breakfast"
    ],
    "mainProtein": "legumes"
  },
  {
    "slug": "egyptian-koshari",
    "nameAr": "كشري مصري",
    "nameEn": "Egyptian Koshari",
    "descriptionAr": "كشري مصري من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Koshari is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 30,
    "cookTime": 20,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "مكرونة",
        "nameEn": "pasta",
        "aliases": [
          "مكرونة",
          "معكرونة",
          "pasta",
          "macaroni"
        ],
        "quantity": "250 جرام",
        "required": true
      },
      {
        "nameAr": "عدس",
        "nameEn": "lentils",
        "aliases": [
          "عدس",
          "عدس أصفر",
          "عدس بجبة",
          "lentils"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "حمص",
        "nameEn": "chickpeas",
        "aliases": [
          "حمص",
          "حمص الشام",
          "chickpeas"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "صلصة طماطم",
        "nameEn": "tomato paste",
        "aliases": [
          "صلصة",
          "صلصة طماطم",
          "معجون طماطم",
          "tomato paste"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "legumes"
  },
  {
    "slug": "rice-with-vermicelli",
    "nameAr": "أرز بالشعرية",
    "nameEn": "Rice with Vermicelli",
    "descriptionAr": "أرز بالشعرية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Rice with Vermicelli is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 15,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "شعرية",
        "nameEn": "vermicelli",
        "aliases": [
          "شعرية",
          "لسان عصفور",
          "vermicelli",
          "orzo"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "plain-egyptian-rice",
    "nameAr": "أرز أبيض",
    "nameEn": "Plain Egyptian Rice",
    "descriptionAr": "أرز أبيض من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Plain Egyptian Rice is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 20,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "yellow-turmeric-rice",
    "nameAr": "أرز أصفر",
    "nameEn": "Yellow Turmeric Rice",
    "descriptionAr": "أرز أصفر من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Yellow Turmeric Rice is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 25,
    "cookTime": 50,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-baked-rice",
    "nameAr": "أرز معمر",
    "nameEn": "Egyptian Baked Rice",
    "descriptionAr": "أرز معمر من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Baked Rice is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 30,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "قشطة",
        "nameEn": "cream",
        "aliases": [
          "قشطة",
          "كريمة",
          "cream"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "rice-with-nuts-and-raisins",
    "nameAr": "أرز بالخلطة",
    "nameEn": "Rice with Nuts and Raisins",
    "descriptionAr": "أرز بالخلطة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Rice with Nuts and Raisins is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 15,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "مكسرات",
        "nameEn": "nuts",
        "aliases": [
          "مكسرات",
          "لوز",
          "بندق",
          "nuts"
        ],
        "quantity": "¼ كوب",
        "required": true
      },
      {
        "nameAr": "زبيب",
        "nameEn": "raisins",
        "aliases": [
          "زبيب",
          "raisins"
        ],
        "quantity": "¼ كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "قرفة",
        "nameEn": "cinnamon",
        "aliases": [
          "قرفة",
          "cinnamon"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "rice-with-peas",
    "nameAr": "أرز بالبسلة",
    "nameEn": "Rice with Peas",
    "descriptionAr": "أرز بالبسلة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Rice with Peas is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 20,
    "cookTime": 30,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "بسلة",
        "nameEn": "peas",
        "aliases": [
          "بسلة",
          "بازلاء",
          "peas"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "جزر",
        "nameEn": "carrot",
        "aliases": [
          "جزر",
          "carrot",
          "carrots"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "rice-with-lentils",
    "nameAr": "أرز بالعدس",
    "nameEn": "Rice with Lentils",
    "descriptionAr": "أرز بالعدس من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Rice with Lentils is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 25,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "عدس",
        "nameEn": "lentils",
        "aliases": [
          "عدس",
          "عدس أصفر",
          "عدس بجبة",
          "lentils"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "legumes"
  },
  {
    "slug": "sayadeya-rice",
    "nameAr": "أرز صيادية",
    "nameEn": "Sayadeya Rice",
    "descriptionAr": "أرز صيادية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Sayadeya Rice is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 30,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "macaroni-bechamel",
    "nameAr": "مكرونة بالبشاميل",
    "nameEn": "Macaroni Bechamel",
    "descriptionAr": "مكرونة بالبشاميل من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Macaroni Bechamel is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 15,
    "cookTime": 60,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "مكرونة",
        "nameEn": "pasta",
        "aliases": [
          "مكرونة",
          "معكرونة",
          "pasta",
          "macaroni"
        ],
        "quantity": "250 جرام",
        "required": true
      },
      {
        "nameAr": "لحمة مفرومة",
        "nameEn": "minced meat",
        "aliases": [
          "لحمة مفرومة",
          "لحم مفروم",
          "مفروم",
          "minced meat",
          "ground beef"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "pasta-with-egyptian-tomato-sauce",
    "nameAr": "مكرونة بالصلصة المصرية",
    "nameEn": "Pasta with Egyptian Tomato Sauce",
    "descriptionAr": "مكرونة بالصلصة المصرية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Pasta with Egyptian Tomato Sauce is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 20,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "مكرونة",
        "nameEn": "pasta",
        "aliases": [
          "مكرونة",
          "معكرونة",
          "pasta",
          "macaroni"
        ],
        "quantity": "250 جرام",
        "required": true
      },
      {
        "nameAr": "صلصة طماطم",
        "nameEn": "tomato paste",
        "aliases": [
          "صلصة",
          "صلصة طماطم",
          "معجون طماطم",
          "tomato paste"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "pasta-with-liver",
    "nameAr": "مكرونة بالكبدة",
    "nameEn": "Pasta with Liver",
    "descriptionAr": "مكرونة بالكبدة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Pasta with Liver is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 25,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "مكرونة",
        "nameEn": "pasta",
        "aliases": [
          "مكرونة",
          "معكرونة",
          "pasta",
          "macaroni"
        ],
        "quantity": "250 جرام",
        "required": true
      },
      {
        "nameAr": "كبدة",
        "nameEn": "liver",
        "aliases": [
          "كبدة",
          "كبد",
          "liver"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "فلفل أخضر",
        "nameEn": "green pepper",
        "aliases": [
          "فلفل أخضر",
          "فلفل رومي",
          "فلفل حار",
          "green pepper",
          "bell pepper"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "liver"
  },
  {
    "slug": "pasta-with-sausage",
    "nameAr": "مكرونة بالسجق",
    "nameEn": "Pasta with Sausage",
    "descriptionAr": "مكرونة بالسجق من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Pasta with Sausage is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 30,
    "cookTime": 40,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "مكرونة",
        "nameEn": "pasta",
        "aliases": [
          "مكرونة",
          "معكرونة",
          "pasta",
          "macaroni"
        ],
        "quantity": "250 جرام",
        "required": true
      },
      {
        "nameAr": "سجق",
        "nameEn": "sausage",
        "aliases": [
          "سجق",
          "نقانق",
          "sausage"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "sausage"
  },
  {
    "slug": "egyptian-fatta",
    "nameAr": "فتة مصرية",
    "nameEn": "Egyptian Fatta",
    "descriptionAr": "فتة مصرية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Fatta is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 15,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "عيش بلدي",
        "nameEn": "baladi bread",
        "aliases": [
          "عيش",
          "عيش بلدي",
          "خبز",
          "baladi bread",
          "bread"
        ],
        "quantity": "2 رغيف",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "خل",
        "nameEn": "vinegar",
        "aliases": [
          "خل",
          "خل أبيض",
          "vinegar"
        ],
        "quantity": "1 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "صلصة طماطم",
        "nameEn": "tomato paste",
        "aliases": [
          "صلصة",
          "صلصة طماطم",
          "معجون طماطم",
          "tomato paste"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "orzo-soup",
    "nameAr": "شوربة لسان عصفور",
    "nameEn": "Orzo Soup",
    "descriptionAr": "شوربة لسان عصفور من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Orzo Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Rice & Pasta",
    "categoryAr": "أرز ومكرونة وحبوب",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 20,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "شعرية",
        "nameEn": "vermicelli",
        "aliases": [
          "شعرية",
          "لسان عصفور",
          "vermicelli",
          "orzo"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "جزر",
        "nameEn": "carrot",
        "aliases": [
          "جزر",
          "carrot",
          "carrots"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الأرز أو جهّزي المكرونة حسب نوع الوصفة، وقطّعي باقي المكونات.",
      "شوّحي البصل والثوم في السمن أو الزيت حتى يذبلا، ثم أضيفي المكونات الأساسية والصلصة أو المرقة.",
      "أضيفي الأرز والسائل المناسب أو اسلقي المكرونة في ماء مغلي، مع التقليب من وقت لآخر.",
      "اضبطي الملح والتوابل، واتركي الطبق حتى ينضج تمامًا ثم قدّميه ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "rice & pasta"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-hawawshi",
    "nameAr": "حواوشي",
    "nameEn": "Egyptian Hawawshi",
    "descriptionAr": "حواوشي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Hawawshi is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 25,
    "cookTime": 20,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "عيش بلدي",
        "nameEn": "baladi bread",
        "aliases": [
          "عيش",
          "عيش بلدي",
          "خبز",
          "baladi bread",
          "bread"
        ],
        "quantity": "2 رغيف",
        "required": true
      },
      {
        "nameAr": "لحمة مفرومة",
        "nameEn": "minced meat",
        "aliases": [
          "لحمة مفرومة",
          "لحم مفروم",
          "مفروم",
          "minced meat",
          "ground beef"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "فلفل أخضر",
        "nameEn": "green pepper",
        "aliases": [
          "فلفل أخضر",
          "فلفل رومي",
          "فلفل حار",
          "green pepper",
          "bell pepper"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "beef"
  },
  {
    "slug": "grilled-kofta",
    "nameAr": "كفتة مشوية",
    "nameEn": "Grilled Kofta",
    "descriptionAr": "كفتة مشوية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Grilled Kofta is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 30,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "لحمة مفرومة",
        "nameEn": "minced meat",
        "aliases": [
          "لحمة مفرومة",
          "لحم مفروم",
          "مفروم",
          "minced meat",
          "ground beef"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بقدونس",
        "nameEn": "parsley",
        "aliases": [
          "بقدونس",
          "parsley"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "beef"
  },
  {
    "slug": "kofta-in-tomato-sauce",
    "nameAr": "كفتة بالصلصة",
    "nameEn": "Kofta in Tomato Sauce",
    "descriptionAr": "كفتة بالصلصة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Kofta in Tomato Sauce is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 15,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "لحمة مفرومة",
        "nameEn": "minced meat",
        "aliases": [
          "لحمة مفرومة",
          "لحم مفروم",
          "مفروم",
          "minced meat",
          "ground beef"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "صلصة طماطم",
        "nameEn": "tomato paste",
        "aliases": [
          "صلصة",
          "صلصة طماطم",
          "معجون طماطم",
          "tomato paste"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "beef"
  },
  {
    "slug": "egyptian-kebab",
    "nameAr": "كباب",
    "nameEn": "Egyptian Kebab",
    "descriptionAr": "كباب من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Kebab is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 20,
    "cookTime": 50,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "لحمة",
        "nameEn": "meat",
        "aliases": [
          "لحمة",
          "لحم",
          "لحمة حمراء",
          "beef",
          "meat"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "beef"
  },
  {
    "slug": "kebab-halla",
    "nameAr": "كباب حلة",
    "nameEn": "Kebab Halla",
    "descriptionAr": "كباب حلة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Kebab Halla is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 25,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "لحمة",
        "nameEn": "meat",
        "aliases": [
          "لحمة",
          "لحم",
          "لحمة حمراء",
          "beef",
          "meat"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "beef"
  },
  {
    "slug": "alexandrian-liver",
    "nameAr": "كبدة إسكندراني",
    "nameEn": "Alexandrian Liver",
    "descriptionAr": "كبدة إسكندراني من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Alexandrian Liver is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": "الإسكندرية",
    "prepTime": 30,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "كبدة",
        "nameEn": "liver",
        "aliases": [
          "كبدة",
          "كبد",
          "liver"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "فلفل أخضر",
        "nameEn": "green pepper",
        "aliases": [
          "فلفل أخضر",
          "فلفل رومي",
          "فلفل حار",
          "green pepper",
          "bell pepper"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "liver"
  },
  {
    "slug": "alexandrian-sausage",
    "nameAr": "سجق إسكندراني",
    "nameEn": "Alexandrian Sausage",
    "descriptionAr": "سجق إسكندراني من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Alexandrian Sausage is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": "الإسكندرية",
    "prepTime": 15,
    "cookTime": 30,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "سجق",
        "nameEn": "sausage",
        "aliases": [
          "سجق",
          "نقانق",
          "sausage"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "فلفل أخضر",
        "nameEn": "green pepper",
        "aliases": [
          "فلفل أخضر",
          "فلفل رومي",
          "فلفل حار",
          "green pepper",
          "bell pepper"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "sausage"
  },
  {
    "slug": "beef-with-onions",
    "nameAr": "لحمة بالبصل",
    "nameEn": "Beef with Onions",
    "descriptionAr": "لحمة بالبصل من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Beef with Onions is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 20,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "لحمة",
        "nameEn": "meat",
        "aliases": [
          "لحمة",
          "لحم",
          "لحمة حمراء",
          "beef",
          "meat"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "beef"
  },
  {
    "slug": "beef-with-vegetables",
    "nameAr": "لحمة بالخضار",
    "nameEn": "Beef with Vegetables",
    "descriptionAr": "لحمة بالخضار من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Beef with Vegetables is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 25,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "لحمة",
        "nameEn": "meat",
        "aliases": [
          "لحمة",
          "لحم",
          "لحمة حمراء",
          "beef",
          "meat"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "جزر",
        "nameEn": "carrot",
        "aliases": [
          "جزر",
          "carrot",
          "carrots"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بسلة",
        "nameEn": "peas",
        "aliases": [
          "بسلة",
          "بازلاء",
          "peas"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "بطاطس",
        "nameEn": "potato",
        "aliases": [
          "بطاطس",
          "بطاطا",
          "potato",
          "potatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "beef"
  },
  {
    "slug": "potato-tray-with-beef",
    "nameAr": "صينية بطاطس باللحمة",
    "nameEn": "Potato Tray with Beef",
    "descriptionAr": "صينية بطاطس باللحمة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Potato Tray with Beef is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 30,
    "cookTime": 60,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "بطاطس",
        "nameEn": "potato",
        "aliases": [
          "بطاطس",
          "بطاطا",
          "potato",
          "potatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "لحمة",
        "nameEn": "meat",
        "aliases": [
          "لحمة",
          "لحم",
          "لحمة حمراء",
          "beef",
          "meat"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "beef"
  },
  {
    "slug": "chicken-and-potato-tray",
    "nameAr": "صينية فراخ بالبطاطس",
    "nameEn": "Chicken and Potato Tray",
    "descriptionAr": "صينية فراخ بالبطاطس من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Chicken and Potato Tray is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 15,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "فراخ",
        "nameEn": "chicken",
        "aliases": [
          "فراخ",
          "فراخة",
          "دجاج",
          "chicken"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "بطاطس",
        "nameEn": "potato",
        "aliases": [
          "بطاطس",
          "بطاطا",
          "potato",
          "potatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "chicken"
  },
  {
    "slug": "egyptian-grilled-chicken",
    "nameAr": "فراخ مشوية",
    "nameEn": "Egyptian Grilled Chicken",
    "descriptionAr": "فراخ مشوية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Grilled Chicken is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 20,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "فراخ",
        "nameEn": "chicken",
        "aliases": [
          "فراخ",
          "فراخة",
          "دجاج",
          "chicken"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "زبادي",
        "nameEn": "yogurt",
        "aliases": [
          "زبادي",
          "روب",
          "yogurt"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "chicken"
  },
  {
    "slug": "pan-roasted-chicken",
    "nameAr": "فراخ محمرة",
    "nameEn": "Pan-Roasted Chicken",
    "descriptionAr": "فراخ محمرة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Pan-Roasted Chicken is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 25,
    "cookTime": 40,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "فراخ",
        "nameEn": "chicken",
        "aliases": [
          "فراخ",
          "فراخة",
          "دجاج",
          "chicken"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "chicken"
  },
  {
    "slug": "chicken-in-tomato-sauce",
    "nameAr": "فراخ بالصلصة",
    "nameEn": "Chicken in Tomato Sauce",
    "descriptionAr": "فراخ بالصلصة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Chicken in Tomato Sauce is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 30,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "فراخ",
        "nameEn": "chicken",
        "aliases": [
          "فراخ",
          "فراخة",
          "دجاج",
          "chicken"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "صلصة طماطم",
        "nameEn": "tomato paste",
        "aliases": [
          "صلصة",
          "صلصة طماطم",
          "معجون طماطم",
          "tomato paste"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "chicken"
  },
  {
    "slug": "chicken-with-lemon",
    "nameAr": "فراخ بالليمون",
    "nameEn": "Chicken with Lemon",
    "descriptionAr": "فراخ بالليمون من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Chicken with Lemon is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Meat & Chicken",
    "categoryAr": "لحوم وفراخ",
    "subcategory": "أطباق رئيسية",
    "region": null,
    "prepTime": 15,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "فراخ",
        "nameEn": "chicken",
        "aliases": [
          "فراخ",
          "فراخة",
          "دجاج",
          "chicken"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "meat & chicken"
    ],
    "mainProtein": "chicken"
  },
  {
    "slug": "grilled-tilapia",
    "nameAr": "سمك بلطي مشوي",
    "nameEn": "Grilled Tilapia",
    "descriptionAr": "سمك بلطي مشوي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Grilled Tilapia is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 20,
    "cookTime": 20,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "سمك",
        "nameEn": "fish",
        "aliases": [
          "سمك",
          "سمكة",
          "سمك بلطي",
          "fish"
        ],
        "quantity": "2 سمكة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "fish"
  },
  {
    "slug": "egyptian-fried-fish",
    "nameAr": "سمك مقلي",
    "nameEn": "Egyptian Fried Fish",
    "descriptionAr": "سمك مقلي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Fried Fish is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 25,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سمك",
        "nameEn": "fish",
        "aliases": [
          "سمك",
          "سمكة",
          "سمك بلطي",
          "fish"
        ],
        "quantity": "2 سمكة",
        "required": true
      },
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "fish"
  },
  {
    "slug": "sengari-baked-fish",
    "nameAr": "سمك سنجاري",
    "nameEn": "Sengari Baked Fish",
    "descriptionAr": "سمك سنجاري من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Sengari Baked Fish is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 30,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سمك",
        "nameEn": "fish",
        "aliases": [
          "سمك",
          "سمكة",
          "سمك بلطي",
          "fish"
        ],
        "quantity": "2 سمكة",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "فلفل أخضر",
        "nameEn": "green pepper",
        "aliases": [
          "فلفل أخضر",
          "فلفل رومي",
          "فلفل حار",
          "green pepper",
          "bell pepper"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "fish"
  },
  {
    "slug": "fish-sayadeya",
    "nameAr": "سمك صيادية",
    "nameEn": "Fish Sayadeya",
    "descriptionAr": "سمك صيادية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Fish Sayadeya is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 15,
    "cookTime": 50,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "سمك",
        "nameEn": "fish",
        "aliases": [
          "سمك",
          "سمكة",
          "سمك بلطي",
          "fish"
        ],
        "quantity": "2 سمكة",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "fish"
  },
  {
    "slug": "grilled-shrimp",
    "nameAr": "جمبري مشوي",
    "nameEn": "Grilled Shrimp",
    "descriptionAr": "جمبري مشوي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Grilled Shrimp is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 20,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "جمبري",
        "nameEn": "shrimp",
        "aliases": [
          "جمبري",
          "قريدس",
          "shrimp",
          "prawns"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "shrimp"
  },
  {
    "slug": "fried-shrimp",
    "nameAr": "جمبري مقلي",
    "nameEn": "Fried Shrimp",
    "descriptionAr": "جمبري مقلي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Fried Shrimp is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 25,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "جمبري",
        "nameEn": "shrimp",
        "aliases": [
          "جمبري",
          "قريدس",
          "shrimp",
          "prawns"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "shrimp"
  },
  {
    "slug": "shrimp-casserole",
    "nameAr": "طاجن جمبري",
    "nameEn": "Shrimp Casserole",
    "descriptionAr": "طاجن جمبري من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Shrimp Casserole is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 30,
    "cookTime": 30,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "جمبري",
        "nameEn": "shrimp",
        "aliases": [
          "جمبري",
          "قريدس",
          "shrimp",
          "prawns"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "فلفل أخضر",
        "nameEn": "green pepper",
        "aliases": [
          "فلفل أخضر",
          "فلفل رومي",
          "فلفل حار",
          "green pepper",
          "bell pepper"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "shrimp"
  },
  {
    "slug": "seafood-casserole",
    "nameAr": "طاجن سي فود",
    "nameEn": "Seafood Casserole",
    "descriptionAr": "طاجن سي فود من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Seafood Casserole is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 15,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سي فود",
        "nameEn": "seafood",
        "aliases": [
          "سي فود",
          "مأكولات بحرية",
          "seafood"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "seafood"
  },
  {
    "slug": "fried-calamari",
    "nameAr": "كاليماري مقلي",
    "nameEn": "Fried Calamari",
    "descriptionAr": "كاليماري مقلي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Fried Calamari is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 20,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "كاليماري",
        "nameEn": "calamari",
        "aliases": [
          "كاليماري",
          "سبيط",
          "calamari",
          "squid"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "seafood"
  },
  {
    "slug": "seafood-soup",
    "nameAr": "شوربة سي فود",
    "nameEn": "Seafood Soup",
    "descriptionAr": "شوربة سي فود من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Seafood Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 25,
    "cookTime": 60,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "سي فود",
        "nameEn": "seafood",
        "aliases": [
          "سي فود",
          "مأكولات بحرية",
          "seafood"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "قشطة",
        "nameEn": "cream",
        "aliases": [
          "قشطة",
          "كريمة",
          "cream"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "seafood"
  },
  {
    "slug": "fish-in-tomato-sauce",
    "nameAr": "سمك بالصلصة",
    "nameEn": "Fish in Tomato Sauce",
    "descriptionAr": "سمك بالصلصة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Fish in Tomato Sauce is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 30,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سمك",
        "nameEn": "fish",
        "aliases": [
          "سمك",
          "سمكة",
          "سمك بلطي",
          "fish"
        ],
        "quantity": "2 سمكة",
        "required": true
      },
      {
        "nameAr": "صلصة طماطم",
        "nameEn": "tomato paste",
        "aliases": [
          "صلصة",
          "صلصة طماطم",
          "معجون طماطم",
          "tomato paste"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "fish"
  },
  {
    "slug": "fish-with-tahini",
    "nameAr": "سمك بالطحينة",
    "nameEn": "Fish with Tahini",
    "descriptionAr": "سمك بالطحينة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Fish with Tahini is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 15,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سمك",
        "nameEn": "fish",
        "aliases": [
          "سمك",
          "سمكة",
          "سمك بلطي",
          "fish"
        ],
        "quantity": "2 سمكة",
        "required": true
      },
      {
        "nameAr": "طحينة",
        "nameEn": "tahini",
        "aliases": [
          "طحينة",
          "طحينيه",
          "tahini"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "fish"
  },
  {
    "slug": "egyptian-fish-tagine",
    "nameAr": "طاجن سمك",
    "nameEn": "Egyptian Fish Tagine",
    "descriptionAr": "طاجن سمك من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Fish Tagine is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 20,
    "cookTime": 40,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "سمك",
        "nameEn": "fish",
        "aliases": [
          "سمك",
          "سمكة",
          "سمك بلطي",
          "fish"
        ],
        "quantity": "2 سمكة",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بطاطس",
        "nameEn": "potato",
        "aliases": [
          "بطاطس",
          "بطاطا",
          "potato",
          "potatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "fish"
  },
  {
    "slug": "smoked-herring-with-tahini",
    "nameAr": "رنجة بالطحينة",
    "nameEn": "Smoked Herring with Tahini",
    "descriptionAr": "رنجة بالطحينة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Smoked Herring with Tahini is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 25,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "رنجة",
        "nameEn": "mackerel",
        "aliases": [
          "رنجة",
          "سمك مدخن",
          "mackerel",
          "smoked herring"
        ],
        "quantity": "1 سمكة",
        "required": true
      },
      {
        "nameAr": "طحينة",
        "nameEn": "tahini",
        "aliases": [
          "طحينة",
          "طحينيه",
          "tahini"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "fish"
  },
  {
    "slug": "feseekh-with-lemon",
    "nameAr": "فسيخ بالليمون",
    "nameEn": "Feseekh with Lemon",
    "descriptionAr": "فسيخ بالليمون من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Feseekh with Lemon is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Seafood",
    "categoryAr": "أسماك ومأكولات بحرية",
    "subcategory": "أطباق بحرية",
    "region": null,
    "prepTime": 30,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "فسيخ",
        "nameEn": "feseekh",
        "aliases": [
          "فسيخ",
          "fسيخ",
          "feseekh"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "نظّفي البروتين المستخدم وجفّفيه، ثم تبّليه بالملح والفلفل والكمون والليمون.",
      "سخّني الزيت في حلة أو صينية، وشوّحي البصل والثوم ثم أضيفي الطماطم أو المرقة حسب الوصفة.",
      "أضيفي المكون الأساسي واطهيه بالطريقة المناسبة حتى ينضج تمامًا.",
      "تأكدي من تمام النضج، واضبطي التتبيلة وقدّمي الطبق ساخنًا مع الأرز أو العيش."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "seafood"
    ],
    "mainProtein": "fish"
  },
  {
    "slug": "molokhia",
    "nameAr": "ملوخية",
    "nameEn": "Molokhia",
    "descriptionAr": "ملوخية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Molokhia is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 15,
    "cookTime": 20,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "ملوخية",
        "nameEn": "molokhia",
        "aliases": [
          "ملوخية",
          "ملوخيه",
          "molokhia",
          "jute leaves"
        ],
        "quantity": "½ كيلو",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-okra-stew",
    "nameAr": "بامية",
    "nameEn": "Egyptian Okra Stew",
    "descriptionAr": "بامية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Okra Stew is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 20,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "بامية",
        "nameEn": "okra",
        "aliases": [
          "بامية",
          "okra"
        ],
        "quantity": "½ كيلو",
        "required": true
      },
      {
        "nameAr": "صلصة طماطم",
        "nameEn": "tomato paste",
        "aliases": [
          "صلصة",
          "صلصة طماطم",
          "معجون طماطم",
          "tomato paste"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-moussaka",
    "nameAr": "مسقعة مصرية",
    "nameEn": "Egyptian Moussaka",
    "descriptionAr": "مسقعة مصرية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Moussaka is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 25,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "باذنجان",
        "nameEn": "eggplant",
        "aliases": [
          "باذنجان",
          "بتنجان",
          "eggplant",
          "aubergine"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "فلفل أخضر",
        "nameEn": "green pepper",
        "aliases": [
          "فلفل أخضر",
          "فلفل رومي",
          "فلفل حار",
          "green pepper",
          "bell pepper"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "peas-and-carrots",
    "nameAr": "بسلة بالجزر",
    "nameEn": "Peas and Carrots",
    "descriptionAr": "بسلة بالجزر من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Peas and Carrots is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 30,
    "cookTime": 50,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "بسلة",
        "nameEn": "peas",
        "aliases": [
          "بسلة",
          "بازلاء",
          "peas"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "جزر",
        "nameEn": "carrot",
        "aliases": [
          "جزر",
          "carrot",
          "carrots"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "صلصة طماطم",
        "nameEn": "tomato paste",
        "aliases": [
          "صلصة",
          "صلصة طماطم",
          "معجون طماطم",
          "tomato paste"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "green-bean-stew",
    "nameAr": "فاصوليا خضراء",
    "nameEn": "Green Bean Stew",
    "descriptionAr": "فاصوليا خضراء من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Green Bean Stew is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 15,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "فاصوليا",
        "nameEn": "beans",
        "aliases": [
          "فاصوليا",
          "فاصوليا خضراء",
          "green beans",
          "beans"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "صلصة طماطم",
        "nameEn": "tomato paste",
        "aliases": [
          "صلصة",
          "صلصة طماطم",
          "معجون طماطم",
          "tomato paste"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-spinach-stew",
    "nameAr": "سبانخ",
    "nameEn": "Egyptian Spinach Stew",
    "descriptionAr": "سبانخ من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Spinach Stew is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 20,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سبانخ",
        "nameEn": "spinach",
        "aliases": [
          "سبانخ",
          "spinach"
        ],
        "quantity": "½ كيلو",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "taro-with-chard",
    "nameAr": "قلقاس بالسلق",
    "nameEn": "Taro with Chard",
    "descriptionAr": "قلقاس بالسلق من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Taro with Chard is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 25,
    "cookTime": 30,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "قلقاس",
        "nameEn": "taro",
        "aliases": [
          "قلقاس",
          "taro"
        ],
        "quantity": "½ كيلو",
        "required": true
      },
      {
        "nameAr": "سلق",
        "nameEn": "chard",
        "aliases": [
          "سلق",
          "chard"
        ],
        "quantity": "1 حزمة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-potato-tray",
    "nameAr": "بطاطس صينية",
    "nameEn": "Egyptian Potato Tray",
    "descriptionAr": "بطاطس صينية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Potato Tray is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 30,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "بطاطس",
        "nameEn": "potato",
        "aliases": [
          "بطاطس",
          "بطاطا",
          "potato",
          "potatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "potatoes-with-bechamel",
    "nameAr": "بطاطس بالبشاميل",
    "nameEn": "Potatoes with Bechamel",
    "descriptionAr": "بطاطس بالبشاميل من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Potatoes with Bechamel is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 15,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "بطاطس",
        "nameEn": "potato",
        "aliases": [
          "بطاطس",
          "بطاطا",
          "potato",
          "potatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "جبنة",
        "nameEn": "cheese",
        "aliases": [
          "جبنة",
          "جبن",
          "جبنة بيضاء",
          "cheese"
        ],
        "quantity": "100 جرام",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "zucchini-in-tomato-sauce",
    "nameAr": "كوسة بالصلصة",
    "nameEn": "Zucchini in Tomato Sauce",
    "descriptionAr": "كوسة بالصلصة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Zucchini in Tomato Sauce is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 20,
    "cookTime": 60,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "كوسة",
        "nameEn": "zucchini",
        "aliases": [
          "كوسة",
          "كوسا",
          "zucchini",
          "courgette"
        ],
        "quantity": "3 حبات",
        "required": true
      },
      {
        "nameAr": "صلصة طماطم",
        "nameEn": "tomato paste",
        "aliases": [
          "صلصة",
          "صلصة طماطم",
          "معجون طماطم",
          "tomato paste"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "eggplant-with-vinegar-and-garlic",
    "nameAr": "باذنجان بالخل والثوم",
    "nameEn": "Eggplant with Vinegar and Garlic",
    "descriptionAr": "باذنجان بالخل والثوم من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Eggplant with Vinegar and Garlic is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 25,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "باذنجان",
        "nameEn": "eggplant",
        "aliases": [
          "باذنجان",
          "بتنجان",
          "eggplant",
          "aubergine"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "خل",
        "nameEn": "vinegar",
        "aliases": [
          "خل",
          "خل أبيض",
          "vinegar"
        ],
        "quantity": "1 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "black-eyed-pea-stew",
    "nameAr": "لوبيا",
    "nameEn": "Black-Eyed Pea Stew",
    "descriptionAr": "لوبيا من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Black-Eyed Pea Stew is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 30,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "حمص",
        "nameEn": "chickpeas",
        "aliases": [
          "حمص",
          "حمص الشام",
          "chickpeas"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "صلصة طماطم",
        "nameEn": "tomato paste",
        "aliases": [
          "صلصة",
          "صلصة طماطم",
          "معجون طماطم",
          "tomato paste"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "legumes"
  },
  {
    "slug": "egyptian-yellow-lentil-soup",
    "nameAr": "عدس أصفر",
    "nameEn": "Egyptian Yellow Lentil Soup",
    "descriptionAr": "عدس أصفر من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Yellow Lentil Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 15,
    "cookTime": 40,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "عدس",
        "nameEn": "lentils",
        "aliases": [
          "عدس",
          "عدس أصفر",
          "عدس بجبة",
          "lentils"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "جزر",
        "nameEn": "carrot",
        "aliases": [
          "جزر",
          "carrot",
          "carrots"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "legumes"
  },
  {
    "slug": "egyptian-style-saut-ed-vegetables",
    "nameAr": "خضار سوتيه بالطريقة المصرية",
    "nameEn": "Egyptian-Style Sautéed Vegetables",
    "descriptionAr": "خضار سوتيه بالطريقة المصرية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian-Style Sautéed Vegetables is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 20,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "جزر",
        "nameEn": "carrot",
        "aliases": [
          "جزر",
          "carrot",
          "carrots"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بسلة",
        "nameEn": "peas",
        "aliases": [
          "بسلة",
          "بازلاء",
          "peas"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "بطاطس",
        "nameEn": "potato",
        "aliases": [
          "بطاطس",
          "بطاطا",
          "potato",
          "potatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "فاصوليا",
        "nameEn": "beans",
        "aliases": [
          "فاصوليا",
          "فاصوليا خضراء",
          "green beans",
          "beans"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-khobbeiza-greens",
    "nameAr": "خبيزة",
    "nameEn": "Egyptian Khobbeiza Greens",
    "descriptionAr": "خبيزة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Khobbeiza Greens is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Vegetables",
    "categoryAr": "خضار وأكلات بيتية",
    "subcategory": "أطباق خضار",
    "region": null,
    "prepTime": 25,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سبانخ",
        "nameEn": "spinach",
        "aliases": [
          "سبانخ",
          "spinach"
        ],
        "quantity": "½ كيلو",
        "required": true
      },
      {
        "nameAr": "سلق",
        "nameEn": "chard",
        "aliases": [
          "سلق",
          "chard"
        ],
        "quantity": "1 حزمة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "vegetables"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "stuffed-grape-leaves",
    "nameAr": "محشي ورق عنب",
    "nameEn": "Stuffed Grape Leaves",
    "descriptionAr": "محشي ورق عنب من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed Grape Leaves is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 30,
    "cookTime": 20,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "ورق عنب",
        "nameEn": "grape leaves",
        "aliases": [
          "ورق عنب",
          "ورق العنب",
          "grape leaves"
        ],
        "quantity": "½ كيلو",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بقدونس",
        "nameEn": "parsley",
        "aliases": [
          "بقدونس",
          "parsley"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "stuffed-cabbage",
    "nameAr": "محشي كرنب",
    "nameEn": "Stuffed Cabbage",
    "descriptionAr": "محشي كرنب من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed Cabbage is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 15,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "كرنب",
        "nameEn": "cabbage",
        "aliases": [
          "كرنب",
          "ملفوف",
          "cabbage"
        ],
        "quantity": "1 رأس",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "stuffed-zucchini",
    "nameAr": "محشي كوسة",
    "nameEn": "Stuffed Zucchini",
    "descriptionAr": "محشي كوسة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed Zucchini is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 20,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "كوسة",
        "nameEn": "zucchini",
        "aliases": [
          "كوسة",
          "كوسا",
          "zucchini",
          "courgette"
        ],
        "quantity": "3 حبات",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بقدونس",
        "nameEn": "parsley",
        "aliases": [
          "بقدونس",
          "parsley"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "stuffed-eggplant",
    "nameAr": "محشي باذنجان",
    "nameEn": "Stuffed Eggplant",
    "descriptionAr": "محشي باذنجان من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed Eggplant is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 25,
    "cookTime": 50,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "باذنجان",
        "nameEn": "eggplant",
        "aliases": [
          "باذنجان",
          "بتنجان",
          "eggplant",
          "aubergine"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "stuffed-peppers",
    "nameAr": "محشي فلفل",
    "nameEn": "Stuffed Peppers",
    "descriptionAr": "محشي فلفل من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed Peppers is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 30,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "فلفل أخضر",
        "nameEn": "green pepper",
        "aliases": [
          "فلفل أخضر",
          "فلفل رومي",
          "فلفل حار",
          "green pepper",
          "bell pepper"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بقدونس",
        "nameEn": "parsley",
        "aliases": [
          "بقدونس",
          "parsley"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "stuffed-tomatoes",
    "nameAr": "محشي طماطم",
    "nameEn": "Stuffed Tomatoes",
    "descriptionAr": "محشي طماطم من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed Tomatoes is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 15,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بقدونس",
        "nameEn": "parsley",
        "aliases": [
          "بقدونس",
          "parsley"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "stuffed-onions",
    "nameAr": "محشي بصل",
    "nameEn": "Stuffed Onions",
    "descriptionAr": "محشي بصل من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed Onions is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 20,
    "cookTime": 30,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بقدونس",
        "nameEn": "parsley",
        "aliases": [
          "بقدونس",
          "parsley"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "mixed-egyptian-mahshi",
    "nameAr": "محشي مشكل",
    "nameEn": "Mixed Egyptian Mahshi",
    "descriptionAr": "محشي مشكل من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Mixed Egyptian Mahshi is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 25,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "كوسة",
        "nameEn": "zucchini",
        "aliases": [
          "كوسة",
          "كوسا",
          "zucchini",
          "courgette"
        ],
        "quantity": "3 حبات",
        "required": true
      },
      {
        "nameAr": "باذنجان",
        "nameEn": "eggplant",
        "aliases": [
          "باذنجان",
          "بتنجان",
          "eggplant",
          "aubergine"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "فلفل أخضر",
        "nameEn": "green pepper",
        "aliases": [
          "فلفل أخضر",
          "فلفل رومي",
          "فلفل حار",
          "green pepper",
          "bell pepper"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "stuffed-lettuce-leaves",
    "nameAr": "محشي ورق خس",
    "nameEn": "Stuffed Lettuce Leaves",
    "descriptionAr": "محشي ورق خس من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed Lettuce Leaves is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 30,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "كرنب",
        "nameEn": "cabbage",
        "aliases": [
          "كرنب",
          "ملفوف",
          "cabbage"
        ],
        "quantity": "1 رأس",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بقدونس",
        "nameEn": "parsley",
        "aliases": [
          "بقدونس",
          "parsley"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "stuffed-potatoes",
    "nameAr": "محشي بطاطس",
    "nameEn": "Stuffed Potatoes",
    "descriptionAr": "محشي بطاطس من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed Potatoes is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 15,
    "cookTime": 60,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "بطاطس",
        "nameEn": "potato",
        "aliases": [
          "بطاطس",
          "بطاطا",
          "potato",
          "potatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "لحمة مفرومة",
        "nameEn": "minced meat",
        "aliases": [
          "لحمة مفرومة",
          "لحم مفروم",
          "مفروم",
          "minced meat",
          "ground beef"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "beef"
  },
  {
    "slug": "stuffed-carrots",
    "nameAr": "محشي جزر",
    "nameEn": "Stuffed Carrots",
    "descriptionAr": "محشي جزر من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed Carrots is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 20,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "جزر",
        "nameEn": "carrot",
        "aliases": [
          "جزر",
          "carrot",
          "carrots"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بقدونس",
        "nameEn": "parsley",
        "aliases": [
          "بقدونس",
          "parsley"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "stuffed-squash",
    "nameAr": "محشي قرع",
    "nameEn": "Stuffed Squash",
    "descriptionAr": "محشي قرع من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed Squash is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 25,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "كوسة",
        "nameEn": "zucchini",
        "aliases": [
          "كوسة",
          "كوسا",
          "zucchini",
          "courgette"
        ],
        "quantity": "3 حبات",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "stuffed-mixed-peppers",
    "nameAr": "محشي فلفل ألوان",
    "nameEn": "Stuffed Mixed Peppers",
    "descriptionAr": "محشي فلفل ألوان من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed Mixed Peppers is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 30,
    "cookTime": 40,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "فلفل أخضر",
        "nameEn": "green pepper",
        "aliases": [
          "فلفل أخضر",
          "فلفل رومي",
          "فلفل حار",
          "green pepper",
          "bell pepper"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بقدونس",
        "nameEn": "parsley",
        "aliases": [
          "بقدونس",
          "parsley"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "stuffed-white-eggplant",
    "nameAr": "محشي باذنجان أبيض",
    "nameEn": "Stuffed White Eggplant",
    "descriptionAr": "محشي باذنجان أبيض من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed White Eggplant is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 15,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "باذنجان",
        "nameEn": "eggplant",
        "aliases": [
          "باذنجان",
          "بتنجان",
          "eggplant",
          "aubergine"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "stuffed-chard-leaves",
    "nameAr": "محشي ورق سلق",
    "nameEn": "Stuffed Chard Leaves",
    "descriptionAr": "محشي ورق سلق من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Stuffed Chard Leaves is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Mahshi",
    "categoryAr": "محاشي",
    "subcategory": "محاشي",
    "region": null,
    "prepTime": 20,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سلق",
        "nameEn": "chard",
        "aliases": [
          "سلق",
          "chard"
        ],
        "quantity": "1 حزمة",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بقدونس",
        "nameEn": "parsley",
        "aliases": [
          "بقدونس",
          "parsley"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضار أو أوراق المحشي وجهّزيها للحشو، مع تفريغ الثمار برفق عند الحاجة.",
      "اخلطي الأرز المغسول مع الطماطم والبصل والبقدونس والكزبرة والتوابل وقليل من الزيت.",
      "احشي الخضار بخفة دون ضغط حتى يتمدد الأرز أثناء الطهي، ثم رتّبي القطع في حلة.",
      "أضيفي مرقة ساخنة حتى تصل إلى مستوى مناسب، واتركي المحشي على نار هادئة حتى ينضج الأرز."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "mahshi"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-lentil-soup",
    "nameAr": "شوربة عدس مصرية",
    "nameEn": "Egyptian Lentil Soup",
    "descriptionAr": "شوربة عدس مصرية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Lentil Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 25,
    "cookTime": 20,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "عدس",
        "nameEn": "lentils",
        "aliases": [
          "عدس",
          "عدس أصفر",
          "عدس بجبة",
          "lentils"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "جزر",
        "nameEn": "carrot",
        "aliases": [
          "جزر",
          "carrot",
          "carrots"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "legumes"
  },
  {
    "slug": "vegetable-soup",
    "nameAr": "شوربة خضار",
    "nameEn": "Vegetable Soup",
    "descriptionAr": "شوربة خضار من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Vegetable Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 30,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "جزر",
        "nameEn": "carrot",
        "aliases": [
          "جزر",
          "carrot",
          "carrots"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بطاطس",
        "nameEn": "potato",
        "aliases": [
          "بطاطس",
          "بطاطا",
          "potato",
          "potatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بسلة",
        "nameEn": "peas",
        "aliases": [
          "بسلة",
          "بازلاء",
          "peas"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "فاصوليا",
        "nameEn": "beans",
        "aliases": [
          "فاصوليا",
          "فاصوليا خضراء",
          "green beans",
          "beans"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "chicken-soup",
    "nameAr": "شوربة فراخ",
    "nameEn": "Chicken Soup",
    "descriptionAr": "شوربة فراخ من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Chicken Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 15,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "فراخ",
        "nameEn": "chicken",
        "aliases": [
          "فراخ",
          "فراخة",
          "دجاج",
          "chicken"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "جزر",
        "nameEn": "carrot",
        "aliases": [
          "جزر",
          "carrot",
          "carrots"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "chicken"
  },
  {
    "slug": "beef-soup",
    "nameAr": "شوربة لحمة",
    "nameEn": "Beef Soup",
    "descriptionAr": "شوربة لحمة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Beef Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 20,
    "cookTime": 50,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "لحمة",
        "nameEn": "meat",
        "aliases": [
          "لحمة",
          "لحم",
          "لحمة حمراء",
          "beef",
          "meat"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "جزر",
        "nameEn": "carrot",
        "aliases": [
          "جزر",
          "carrot",
          "carrots"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "beef"
  },
  {
    "slug": "tomato-soup",
    "nameAr": "شوربة طماطم",
    "nameEn": "Tomato Soup",
    "descriptionAr": "شوربة طماطم من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Tomato Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 25,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "صلصة طماطم",
        "nameEn": "tomato paste",
        "aliases": [
          "صلصة",
          "صلصة طماطم",
          "معجون طماطم",
          "tomato paste"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "trotters-soup",
    "nameAr": "شوربة كوارع",
    "nameEn": "Trotters Soup",
    "descriptionAr": "شوربة كوارع من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Trotters Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 30,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "لحمة",
        "nameEn": "meat",
        "aliases": [
          "لحمة",
          "لحم",
          "لحمة حمراء",
          "beef",
          "meat"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "beef"
  },
  {
    "slug": "pigeon-soup",
    "nameAr": "شوربة حمام",
    "nameEn": "Pigeon Soup",
    "descriptionAr": "شوربة حمام من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Pigeon Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 15,
    "cookTime": 30,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "فراخ",
        "nameEn": "chicken",
        "aliases": [
          "فراخ",
          "فراخة",
          "دجاج",
          "chicken"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "شعرية",
        "nameEn": "vermicelli",
        "aliases": [
          "شعرية",
          "لسان عصفور",
          "vermicelli",
          "orzo"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "pigeon"
  },
  {
    "slug": "taro-soup",
    "nameAr": "شوربة قلقاس",
    "nameEn": "Taro Soup",
    "descriptionAr": "شوربة قلقاس من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Taro Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 20,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "قلقاس",
        "nameEn": "taro",
        "aliases": [
          "قلقاس",
          "taro"
        ],
        "quantity": "½ كيلو",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "chicken-orzo-soup",
    "nameAr": "شوربة لسان عصفور بالفراخ",
    "nameEn": "Chicken Orzo Soup",
    "descriptionAr": "شوربة لسان عصفور بالفراخ من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Chicken Orzo Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 25,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "شعرية",
        "nameEn": "vermicelli",
        "aliases": [
          "شعرية",
          "لسان عصفور",
          "vermicelli",
          "orzo"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "فراخ",
        "nameEn": "chicken",
        "aliases": [
          "فراخ",
          "فراخة",
          "دجاج",
          "chicken"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "جزر",
        "nameEn": "carrot",
        "aliases": [
          "جزر",
          "carrot",
          "carrots"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "chicken"
  },
  {
    "slug": "chickpea-soup",
    "nameAr": "شوربة حمص",
    "nameEn": "Chickpea Soup",
    "descriptionAr": "شوربة حمص من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Chickpea Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 30,
    "cookTime": 60,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "حمص",
        "nameEn": "chickpeas",
        "aliases": [
          "حمص",
          "حمص الشام",
          "chickpeas"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "legumes"
  },
  {
    "slug": "spinach-soup",
    "nameAr": "شوربة سبانخ",
    "nameEn": "Spinach Soup",
    "descriptionAr": "شوربة سبانخ من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Spinach Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 15,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سبانخ",
        "nameEn": "spinach",
        "aliases": [
          "سبانخ",
          "spinach"
        ],
        "quantity": "½ كيلو",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "قشطة",
        "nameEn": "cream",
        "aliases": [
          "قشطة",
          "كريمة",
          "cream"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "tomato-vermicelli-soup",
    "nameAr": "شوربة شعيرية بالطماطم",
    "nameEn": "Tomato Vermicelli Soup",
    "descriptionAr": "شوربة شعيرية بالطماطم من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Tomato Vermicelli Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 20,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "شعرية",
        "nameEn": "vermicelli",
        "aliases": [
          "شعرية",
          "لسان عصفور",
          "vermicelli",
          "orzo"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-fish-soup",
    "nameAr": "شوربة سمك",
    "nameEn": "Egyptian Fish Soup",
    "descriptionAr": "شوربة سمك من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Fish Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 25,
    "cookTime": 40,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "سمك",
        "nameEn": "fish",
        "aliases": [
          "سمك",
          "سمكة",
          "سمك بلطي",
          "fish"
        ],
        "quantity": "2 سمكة",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "fish"
  },
  {
    "slug": "creamy-corn-style-soup",
    "nameAr": "شوربة كريمة الذرة المصرية",
    "nameEn": "Creamy Corn-Style Soup",
    "descriptionAr": "شوربة كريمة الذرة المصرية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Creamy Corn-Style Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 30,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "freekeh-soup",
    "nameAr": "شوربة فريك",
    "nameEn": "Freekeh Soup",
    "descriptionAr": "شوربة فريك من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Freekeh Soup is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Soups",
    "categoryAr": "شوربات",
    "subcategory": "شوربات",
    "region": null,
    "prepTime": 15,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "فراخ",
        "nameEn": "chicken",
        "aliases": [
          "فراخ",
          "فراخة",
          "دجاج",
          "chicken"
        ],
        "quantity": "500 جرام",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اغسلي الخضروات جيدًا وقطّعيها إلى قطع متقاربة الحجم.",
      "شوّحي البصل والثوم في قليل من الزيت أو الزبدة، ثم أضيفي الخضار وقلّبي لدقائق.",
      "أضيفي الطماطم أو المرقة والماء والتوابل، واتركي الخليط على نار هادئة حتى تلين المكونات.",
      "اضبطي القوام والملح، وقدّمي الشوربة أو الخضار ساخنًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "soups"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "upper-egyptian-mutabbaq",
    "nameAr": "المطبق الصعيدي",
    "nameEn": "Upper Egyptian Mutabbaq",
    "descriptionAr": "المطبق الصعيدي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Upper Egyptian Mutabbaq is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": "الصعيد أو النوبة حسب الوصفة",
    "prepTime": 20,
    "cookTime": 20,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "لحمة مفرومة",
        "nameEn": "minced meat",
        "aliases": [
          "لحمة مفرومة",
          "لحم مفروم",
          "مفروم",
          "minced meat",
          "ground beef"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "beef"
  },
  {
    "slug": "upper-egyptian-country-feteer",
    "nameAr": "الفطير الصعيدي",
    "nameEn": "Upper Egyptian Country Feteer",
    "descriptionAr": "الفطير الصعيدي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Upper Egyptian Country Feteer is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": "الصعيد أو النوبة حسب الوصفة",
    "prepTime": 25,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "سمنة",
        "nameEn": "ghee",
        "aliases": [
          "سمنة",
          "سمن بلدي",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-asida",
    "nameAr": "العصيدة",
    "nameEn": "Egyptian Asida",
    "descriptionAr": "العصيدة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Asida is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": null,
    "prepTime": 30,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "عسل أسود",
        "nameEn": "molasses",
        "aliases": [
          "عسل أسود",
          "عسل قصب",
          "molasses"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "upper-egyptian-raqaq",
    "nameAr": "الرقاق الصعيدي",
    "nameEn": "Upper Egyptian Raqaq",
    "descriptionAr": "الرقاق الصعيدي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Upper Egyptian Raqaq is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": "الصعيد أو النوبة حسب الوصفة",
    "prepTime": 15,
    "cookTime": 50,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "جلاش",
        "nameEn": "phyllo pastry",
        "aliases": [
          "جلاش",
          "رقاق",
          "phyllo",
          "filo pastry"
        ],
        "quantity": "½ لفة",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "لحمة مفرومة",
        "nameEn": "minced meat",
        "aliases": [
          "لحمة مفرومة",
          "لحم مفروم",
          "مفروم",
          "minced meat",
          "ground beef"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "cairo-style-fatta",
    "nameAr": "فتة بالخل والثوم على الطريقة القاهرية",
    "nameEn": "Cairo-Style Fatta",
    "descriptionAr": "فتة بالخل والثوم على الطريقة القاهرية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Cairo-Style Fatta is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": null,
    "prepTime": 20,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "عيش بلدي",
        "nameEn": "baladi bread",
        "aliases": [
          "عيش",
          "عيش بلدي",
          "خبز",
          "baladi bread",
          "bread"
        ],
        "quantity": "2 رغيف",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "خل",
        "nameEn": "vinegar",
        "aliases": [
          "خل",
          "خل أبيض",
          "vinegar"
        ],
        "quantity": "1 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "صلصة طماطم",
        "nameEn": "tomato paste",
        "aliases": [
          "صلصة",
          "صلصة طماطم",
          "معجون طماطم",
          "tomato paste"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "alexandrian-cumin-fish",
    "nameAr": "سمك إسكندراني بالكمون",
    "nameEn": "Alexandrian Cumin Fish",
    "descriptionAr": "سمك إسكندراني بالكمون من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Alexandrian Cumin Fish is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": "الإسكندرية",
    "prepTime": 25,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سمك",
        "nameEn": "fish",
        "aliases": [
          "سمك",
          "سمكة",
          "سمك بلطي",
          "fish"
        ],
        "quantity": "2 سمكة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "fish"
  },
  {
    "slug": "spicy-alexandrian-liver",
    "nameAr": "كبدة إسكندراني حارة",
    "nameEn": "Spicy Alexandrian Liver",
    "descriptionAr": "كبدة إسكندراني حارة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Spicy Alexandrian Liver is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": "الإسكندرية",
    "prepTime": 30,
    "cookTime": 30,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "كبدة",
        "nameEn": "liver",
        "aliases": [
          "كبدة",
          "كبد",
          "liver"
        ],
        "quantity": "300 جرام",
        "required": true
      },
      {
        "nameAr": "فلفل أخضر",
        "nameEn": "green pepper",
        "aliases": [
          "فلفل أخضر",
          "فلفل رومي",
          "فلفل حار",
          "green pepper",
          "bell pepper"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "شطة",
        "nameEn": "chili",
        "aliases": [
          "شطة",
          "شطة حمراء",
          "فلفل حار",
          "chili"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "liver"
  },
  {
    "slug": "port-said-sayadeya",
    "nameAr": "صيادية بورسعيد",
    "nameEn": "Port Said Sayadeya",
    "descriptionAr": "صيادية بورسعيد من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Port Said Sayadeya is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": "مدن القناة",
    "prepTime": 15,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سمك",
        "nameEn": "fish",
        "aliases": [
          "سمك",
          "سمكة",
          "سمك بلطي",
          "fish"
        ],
        "quantity": "2 سمكة",
        "required": true
      },
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "upper-egyptian-shamsi-bread",
    "nameAr": "خبز شمسي صعيدي",
    "nameEn": "Upper Egyptian Shamsi Bread",
    "descriptionAr": "خبز شمسي صعيدي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Upper Egyptian Shamsi Bread is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": "الصعيد أو النوبة حسب الوصفة",
    "prepTime": 20,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "betaw-bread",
    "nameAr": "عيش بتاو",
    "nameEn": "Betaw Bread",
    "descriptionAr": "عيش بتاو من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Betaw Bread is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": null,
    "prepTime": 25,
    "cookTime": 60,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "عسل أسود",
        "nameEn": "molasses",
        "aliases": [
          "عسل أسود",
          "عسل قصب",
          "molasses"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "weika-okra-dish",
    "nameAr": "ملاح الويكة",
    "nameEn": "Weika Okra Dish",
    "descriptionAr": "ملاح الويكة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Weika Okra Dish is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": "الصعيد أو النوبة حسب الوصفة",
    "prepTime": 30,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "بامية",
        "nameEn": "okra",
        "aliases": [
          "بامية",
          "okra"
        ],
        "quantity": "½ كيلو",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "كزبرة",
        "nameEn": "coriander",
        "aliases": [
          "كزبرة",
          "كزبرة خضراء",
          "coriander",
          "cilantro"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "شوربة",
        "nameEn": "stock",
        "aliases": [
          "شوربة",
          "مرقة",
          "مرق",
          "stock",
          "broth"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "nubian-gurassa-bread",
    "nameAr": "قراصة نوبية",
    "nameEn": "Nubian Gurassa Bread",
    "descriptionAr": "قراصة نوبية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Nubian Gurassa Bread is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": "الصعيد أو النوبة حسب الوصفة",
    "prepTime": 15,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "nubian-dukkah-sauce",
    "nameAr": "دكوة نوبية",
    "nameEn": "Nubian Dukkah Sauce",
    "descriptionAr": "دكوة نوبية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Nubian Dukkah Sauce is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": "الصعيد أو النوبة حسب الوصفة",
    "prepTime": 20,
    "cookTime": 40,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "مكسرات",
        "nameEn": "nuts",
        "aliases": [
          "مكسرات",
          "لوز",
          "بندق",
          "nuts"
        ],
        "quantity": "¼ كوب",
        "required": true
      },
      {
        "nameAr": "سمسم",
        "nameEn": "sesame",
        "aliases": [
          "سمسم",
          "sesame"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "bedouin-date-flatbread",
    "nameAr": "مخبوزات بدوية بالتمر",
    "nameEn": "Bedouin Date Flatbread",
    "descriptionAr": "مخبوزات بدوية بالتمر من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Bedouin Date Flatbread is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": "سيناء",
    "prepTime": 25,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "عجوة",
        "nameEn": "date paste",
        "aliases": [
          "عجوة",
          "تمر",
          "بلح",
          "date paste",
          "dates"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "sinai-style-grilled-fish",
    "nameAr": "سمك مشوي على الطريقة السيناوية",
    "nameEn": "Sinai-Style Grilled Fish",
    "descriptionAr": "سمك مشوي على الطريقة السيناوية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Sinai-Style Grilled Fish is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Regional",
    "categoryAr": "أكلات مصرية إقليمية",
    "subcategory": "أكلات إقليمية",
    "region": "سيناء",
    "prepTime": 30,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سمك",
        "nameEn": "fish",
        "aliases": [
          "سمك",
          "سمكة",
          "سمك بلطي",
          "fish"
        ],
        "quantity": "2 سمكة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ثوم",
        "nameEn": "garlic",
        "aliases": [
          "ثوم",
          "فص ثوم",
          "garlic"
        ],
        "quantity": "3 فصوص",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "regional"
    ],
    "mainProtein": "fish"
  },
  {
    "slug": "egyptian-rice-pudding",
    "nameAr": "رز بلبن",
    "nameEn": "Egyptian Rice Pudding",
    "descriptionAr": "رز بلبن من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Rice Pudding is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 15,
    "cookTime": 20,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "أرز",
        "nameEn": "rice",
        "aliases": [
          "أرز",
          "رز",
          "عيش رز",
          "rice"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "فانيليا",
        "nameEn": "vanilla",
        "aliases": [
          "فانيليا",
          "فانيلا",
          "vanilla"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "قرفة",
        "nameEn": "cinnamon",
        "aliases": [
          "قرفة",
          "cinnamon"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "om-ali",
    "nameAr": "أم علي",
    "nameEn": "Om Ali",
    "descriptionAr": "أم علي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Om Ali is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 20,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "جلاش",
        "nameEn": "phyllo pastry",
        "aliases": [
          "جلاش",
          "رقاق",
          "phyllo",
          "filo pastry"
        ],
        "quantity": "½ لفة",
        "required": true
      },
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "مكسرات",
        "nameEn": "nuts",
        "aliases": [
          "مكسرات",
          "لوز",
          "بندق",
          "nuts"
        ],
        "quantity": "¼ كوب",
        "required": true
      },
      {
        "nameAr": "زبيب",
        "nameEn": "raisins",
        "aliases": [
          "زبيب",
          "raisins"
        ],
        "quantity": "¼ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-kunafa",
    "nameAr": "كنافة",
    "nameEn": "Egyptian Kunafa",
    "descriptionAr": "كنافة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Kunafa is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 25,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "كنافة",
        "nameEn": "kunafa",
        "aliases": [
          "كنافة",
          "عجينة كنافة",
          "kunafa"
        ],
        "quantity": "½ كيلو",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "شربات",
        "nameEn": "syrup",
        "aliases": [
          "شربات",
          "قطر",
          "syrup"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "مكسرات",
        "nameEn": "nuts",
        "aliases": [
          "مكسرات",
          "لوز",
          "بندق",
          "nuts"
        ],
        "quantity": "¼ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "basbousa",
    "nameAr": "بسبوسة",
    "nameEn": "Basbousa",
    "descriptionAr": "بسبوسة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Basbousa is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 30,
    "cookTime": 50,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "سميد",
        "nameEn": "semolina",
        "aliases": [
          "سميد",
          "دقيق سميد",
          "semolina"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "زبادي",
        "nameEn": "yogurt",
        "aliases": [
          "زبادي",
          "روب",
          "yogurt"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "شربات",
        "nameEn": "syrup",
        "aliases": [
          "شربات",
          "قطر",
          "syrup"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-zalabia",
    "nameAr": "زلابية",
    "nameEn": "Egyptian Zalabia",
    "descriptionAr": "زلابية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Zalabia is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 15,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "شربات",
        "nameEn": "syrup",
        "aliases": [
          "شربات",
          "قطر",
          "syrup"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "qatayef",
    "nameAr": "قطايف",
    "nameEn": "Qatayef",
    "descriptionAr": "قطايف من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Qatayef is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 20,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "مكسرات",
        "nameEn": "nuts",
        "aliases": [
          "مكسرات",
          "لوز",
          "بندق",
          "nuts"
        ],
        "quantity": "¼ كوب",
        "required": true
      },
      {
        "nameAr": "شربات",
        "nameEn": "syrup",
        "aliases": [
          "شربات",
          "قطر",
          "syrup"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "balah-el-sham",
    "nameAr": "بلح الشام",
    "nameEn": "Balah El Sham",
    "descriptionAr": "بلح الشام من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Balah El Sham is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 25,
    "cookTime": 30,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "بيض",
        "nameEn": "egg",
        "aliases": [
          "بيض",
          "بيضة",
          "بيضات",
          "egg",
          "eggs"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "شربات",
        "nameEn": "syrup",
        "aliases": [
          "شربات",
          "قطر",
          "syrup"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "louqmet-el-qadi",
    "nameAr": "لقمة القاضي",
    "nameEn": "Louqmet El Qadi",
    "descriptionAr": "لقمة القاضي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Louqmet El Qadi is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 30,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "شربات",
        "nameEn": "syrup",
        "aliases": [
          "شربات",
          "قطر",
          "syrup"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "ghorayeba",
    "nameAr": "غريبة",
    "nameEn": "Ghorayeba",
    "descriptionAr": "غريبة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Ghorayeba is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 15,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "مكسرات",
        "nameEn": "nuts",
        "aliases": [
          "مكسرات",
          "لوز",
          "بندق",
          "nuts"
        ],
        "quantity": "¼ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "eid-kahk",
    "nameAr": "كحك العيد",
    "nameEn": "Eid Kahk",
    "descriptionAr": "كحك العيد من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Eid Kahk is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 20,
    "cookTime": 60,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "سمسم",
        "nameEn": "sesame",
        "aliases": [
          "سمسم",
          "sesame"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "eid-biscuits",
    "nameAr": "بسكويت العيد",
    "nameEn": "Eid Biscuits",
    "descriptionAr": "بسكويت العيد من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Eid Biscuits is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 25,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "بيض",
        "nameEn": "egg",
        "aliases": [
          "بيض",
          "بيضة",
          "بيضات",
          "egg",
          "eggs"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "فانيليا",
        "nameEn": "vanilla",
        "aliases": [
          "فانيليا",
          "فانيلا",
          "vanilla"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "petit-four",
    "nameAr": "بيتي فور",
    "nameEn": "Petit Four",
    "descriptionAr": "بيتي فور من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Petit Four is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 30,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "بيض",
        "nameEn": "egg",
        "aliases": [
          "بيض",
          "بيضة",
          "بيضات",
          "egg",
          "eggs"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "فانيليا",
        "nameEn": "vanilla",
        "aliases": [
          "فانيليا",
          "فانيلا",
          "vanilla"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "date-filled-qors",
    "nameAr": "قرص بالعجوة",
    "nameEn": "Date-Filled Qors",
    "descriptionAr": "قرص بالعجوة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Date-Filled Qors is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 15,
    "cookTime": 40,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "عجوة",
        "nameEn": "date paste",
        "aliases": [
          "عجوة",
          "تمر",
          "بلح",
          "date paste",
          "dates"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "meshabbek",
    "nameAr": "مشبك",
    "nameEn": "Meshabbek",
    "descriptionAr": "مشبك من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Meshabbek is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 20,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "نشا",
        "nameEn": "cornstarch",
        "aliases": [
          "نشا",
          "نشا ذرة",
          "cornstarch"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "شربات",
        "nameEn": "syrup",
        "aliases": [
          "شربات",
          "قطر",
          "syrup"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "aish-el-saraya",
    "nameAr": "عيش السرايا",
    "nameEn": "Aish El Saraya",
    "descriptionAr": "عيش السرايا من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Aish El Saraya is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Desserts",
    "categoryAr": "حلويات مصرية",
    "subcategory": "حلويات",
    "region": null,
    "prepTime": 25,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "عيش بلدي",
        "nameEn": "baladi bread",
        "aliases": [
          "عيش",
          "عيش بلدي",
          "خبز",
          "baladi bread",
          "bread"
        ],
        "quantity": "2 رغيف",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "قشطة",
        "nameEn": "cream",
        "aliases": [
          "قشطة",
          "كريمة",
          "cream"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "مكسرات",
        "nameEn": "nuts",
        "aliases": [
          "مكسرات",
          "لوز",
          "بندق",
          "nuts"
        ],
        "quantity": "¼ كوب",
        "required": true
      },
      {
        "nameAr": "شربات",
        "nameEn": "syrup",
        "aliases": [
          "شربات",
          "قطر",
          "syrup"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "جهّزي المكونات الجافة والسائلة، وسخّني الفرن أو الشربات إذا كانت الوصفة تحتاج ذلك.",
      "اخلطي المكونات الجافة مع الزبدة أو اللبن تدريجيًا حتى تحصلي على القوام المناسب للوصفة.",
      "ضعي الخليط في صينية أو شكّليه حسب نوع الحلوى، ثم اخبزيه أو اقليه حتى ينضج ويأخذ لونًا ذهبيًا.",
      "أضيفي الشربات أو المكسرات أو التزيين المناسب، واتركي الحلوى تهدأ قبل التقديم."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "desserts"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-baladi-bread",
    "nameAr": "عيش بلدي",
    "nameEn": "Egyptian Baladi Bread",
    "descriptionAr": "عيش بلدي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Baladi Bread is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 30,
    "cookTime": 20,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "rural-egyptian-qors",
    "nameAr": "قرص فلاحي",
    "nameEn": "Rural Egyptian Qors",
    "descriptionAr": "قرص فلاحي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Rural Egyptian Qors is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": "الريف المصري",
    "prepTime": 15,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "سمسم",
        "nameEn": "sesame",
        "aliases": [
          "سمسم",
          "sesame"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "dry-raqaq",
    "nameAr": "رقاق ناشف",
    "nameEn": "Dry Raqaq",
    "descriptionAr": "رقاق ناشف من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Dry Raqaq is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 20,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "soft-raqaq",
    "nameAr": "رقاق طري",
    "nameEn": "Soft Raqaq",
    "descriptionAr": "رقاق طري من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Soft Raqaq is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 25,
    "cookTime": 50,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "shamsi-bread",
    "nameAr": "عيش شمسي",
    "nameEn": "Shamsi Bread",
    "descriptionAr": "عيش شمسي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Shamsi Bread is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 30,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-cheese-flatbread",
    "nameAr": "مناقيش بالجبنة بالطريقة المصرية",
    "nameEn": "Egyptian Cheese Flatbread",
    "descriptionAr": "مناقيش بالجبنة بالطريقة المصرية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Cheese Flatbread is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 15,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "جبنة",
        "nameEn": "cheese",
        "aliases": [
          "جبنة",
          "جبن",
          "جبنة بيضاء",
          "cheese"
        ],
        "quantity": "100 جرام",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "زبادي",
        "nameEn": "yogurt",
        "aliases": [
          "زبادي",
          "روب",
          "yogurt"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "cheese"
  },
  {
    "slug": "egyptian-cheese-pastries",
    "nameAr": "فطائر جبنة",
    "nameEn": "Egyptian Cheese Pastries",
    "descriptionAr": "فطائر جبنة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Cheese Pastries is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 20,
    "cookTime": 30,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "جبنة",
        "nameEn": "cheese",
        "aliases": [
          "جبنة",
          "جبن",
          "جبنة بيضاء",
          "cheese"
        ],
        "quantity": "100 جرام",
        "required": true
      },
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "cheese"
  },
  {
    "slug": "sugar-pastries",
    "nameAr": "فطائر سكر",
    "nameEn": "Sugar Pastries",
    "descriptionAr": "فطائر سكر من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Sugar Pastries is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 25,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "date-pastries",
    "nameAr": "فطائر عجوة",
    "nameEn": "Date Pastries",
    "descriptionAr": "فطائر عجوة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Date Pastries is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 30,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "عجوة",
        "nameEn": "date paste",
        "aliases": [
          "عجوة",
          "تمر",
          "بلح",
          "date paste",
          "dates"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "wheat-bran-bread",
    "nameAr": "عيش بالردة",
    "nameEn": "Wheat Bran Bread",
    "descriptionAr": "عيش بالردة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Wheat Bran Bread is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 15,
    "cookTime": 60,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "زيت",
        "nameEn": "oil",
        "aliases": [
          "زيت",
          "زيت نباتي",
          "زيت ذرة",
          "oil",
          "vegetable oil"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "molasses-qors",
    "nameAr": "قرص بالعسل الأسود",
    "nameEn": "Molasses Qors",
    "descriptionAr": "قرص بالعسل الأسود من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Molasses Qors is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 20,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "عسل أسود",
        "nameEn": "molasses",
        "aliases": [
          "عسل أسود",
          "عسل قصب",
          "molasses"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "سمسم",
        "nameEn": "sesame",
        "aliases": [
          "سمسم",
          "sesame"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "sweet-egyptian-feteer",
    "nameAr": "فطير بالسكر",
    "nameEn": "Sweet Egyptian Feteer",
    "descriptionAr": "فطير بالسكر من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Sweet Egyptian Feteer is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 25,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "feteer-with-honey",
    "nameAr": "فطير بالعسل",
    "nameEn": "Feteer with Honey",
    "descriptionAr": "فطير بالعسل من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Feteer with Honey is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 30,
    "cookTime": 40,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "زبدة",
        "nameEn": "butter",
        "aliases": [
          "زبدة",
          "سمنة",
          "butter",
          "ghee"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "عسل أسود",
        "nameEn": "molasses",
        "aliases": [
          "عسل أسود",
          "عسل قصب",
          "molasses"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "pastrami-pastries",
    "nameAr": "فطائر بالبسطرمة",
    "nameEn": "Pastrami Pastries",
    "descriptionAr": "فطائر بالبسطرمة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Pastrami Pastries is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 15,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "بسطرمة",
        "nameEn": "pastrami",
        "aliases": [
          "بسطرمة",
          "pastrami"
        ],
        "quantity": "100 جرام",
        "required": true
      },
      {
        "nameAr": "جبنة",
        "nameEn": "cheese",
        "aliases": [
          "جبنة",
          "جبن",
          "جبنة بيضاء",
          "cheese"
        ],
        "quantity": "100 جرام",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "pastrami"
  },
  {
    "slug": "spinach-pastries",
    "nameAr": "فطائر بالسبانخ",
    "nameEn": "Spinach Pastries",
    "descriptionAr": "فطائر بالسبانخ من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Spinach Pastries is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Bread & Bakery",
    "categoryAr": "مخبوزات ومخبوزات مصرية",
    "subcategory": "مخبوزات",
    "region": null,
    "prepTime": 20,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "دقيق",
        "nameEn": "flour",
        "aliases": [
          "دقيق",
          "طحين",
          "flour"
        ],
        "quantity": "2 كوب",
        "required": true
      },
      {
        "nameAr": "سبانخ",
        "nameEn": "spinach",
        "aliases": [
          "سبانخ",
          "spinach"
        ],
        "quantity": "½ كيلو",
        "required": true
      },
      {
        "nameAr": "بصل",
        "nameEn": "onion",
        "aliases": [
          "بصل",
          "بصلة",
          "بصلات",
          "onion",
          "onions"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "جبنة",
        "nameEn": "cheese",
        "aliases": [
          "جبنة",
          "جبن",
          "جبنة بيضاء",
          "cheese"
        ],
        "quantity": "100 جرام",
        "required": true
      },
      {
        "nameAr": "خميرة",
        "nameEn": "yeast",
        "aliases": [
          "خميرة",
          "خميرة فورية",
          "yeast"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "اخلطي الدقيق مع الخميرة والملح والسكر إن وُجد، ثم أضيفي الماء أو اللبن تدريجيًا.",
      "اعجني حتى تتكون عجينة متماسكة وناعمة، وغطيها واتركيها تختمر في مكان دافئ.",
      "قسّمي العجين وشكّليه حسب نوع المخبوزات، ثم أضيفي الحشو أو التزيين إن وُجد.",
      "اخبزي في فرن ساخن حتى ينضج المخبوز ويأخذ لونًا مناسبًا، ثم اتركيه يهدأ قليلًا."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "bread & bakery"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "hibiscus-drink",
    "nameAr": "كركديه",
    "nameEn": "Hibiscus Drink",
    "descriptionAr": "كركديه من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Hibiscus Drink is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 25,
    "cookTime": 20,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "كركديه",
        "nameEn": "hibiscus",
        "aliases": [
          "كركديه",
          "hibiscus"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "tamarind-drink",
    "nameAr": "تمر هندي",
    "nameEn": "Tamarind Drink",
    "descriptionAr": "تمر هندي من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Tamarind Drink is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 30,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "تمر هندي",
        "nameEn": "tamarind",
        "aliases": [
          "تمر هندي",
          "tamarind"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-sobia",
    "nameAr": "سوبيا",
    "nameEn": "Egyptian Sobia",
    "descriptionAr": "سوبيا من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Sobia is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 15,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "جوز هند",
        "nameEn": "coconut",
        "aliases": [
          "جوز هند",
          "جوز الهند",
          "coconut"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "فانيليا",
        "nameEn": "vanilla",
        "aliases": [
          "فانيليا",
          "فانيلا",
          "vanilla"
        ],
        "quantity": "1 ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "licorice-drink",
    "nameAr": "عرقسوس",
    "nameEn": "Licorice Drink",
    "descriptionAr": "عرقسوس من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Licorice Drink is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 20,
    "cookTime": 50,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "عسل أسود",
        "nameEn": "molasses",
        "aliases": [
          "عسل أسود",
          "عسل قصب",
          "molasses"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "sugarcane-juice",
    "nameAr": "عصير قصب",
    "nameEn": "Sugarcane Juice",
    "descriptionAr": "عصير قصب من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Sugarcane Juice is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 25,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "doum-drink",
    "nameAr": "دوم",
    "nameEn": "Doum Drink",
    "descriptionAr": "دوم من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Doum Drink is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 30,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "قرفة",
        "nameEn": "cinnamon",
        "aliases": [
          "قرفة",
          "cinnamon"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "carob-drink",
    "nameAr": "خروب",
    "nameEn": "Carob Drink",
    "descriptionAr": "خروب من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Carob Drink is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 15,
    "cookTime": 30,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "قرفة",
        "nameEn": "cinnamon",
        "aliases": [
          "قرفة",
          "cinnamon"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "qamar-el-din-drink",
    "nameAr": "قمر الدين",
    "nameEn": "Qamar El Din Drink",
    "descriptionAr": "قمر الدين من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Qamar El Din Drink is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 20,
    "cookTime": 40,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "عجوة",
        "nameEn": "date paste",
        "aliases": [
          "عجوة",
          "تمر",
          "بلح",
          "date paste",
          "dates"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "lemon-mint-drink",
    "nameAr": "ليمون بالنعناع",
    "nameEn": "Lemon Mint Drink",
    "descriptionAr": "ليمون بالنعناع من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Lemon Mint Drink is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 25,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "نعناع",
        "nameEn": "mint",
        "aliases": [
          "نعناع",
          "mint"
        ],
        "quantity": "½ حزمة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-spiced-chickpea-drink",
    "nameAr": "حمص الشام",
    "nameEn": "Egyptian Spiced Chickpea Drink",
    "descriptionAr": "حمص الشام من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Spiced Chickpea Drink is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 30,
    "cookTime": 60,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "حمص",
        "nameEn": "chickpeas",
        "aliases": [
          "حمص",
          "حمص الشام",
          "chickpeas"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "طماطم",
        "nameEn": "tomato",
        "aliases": [
          "طماطم",
          "طماطم بلدي",
          "بندورة",
          "tomato",
          "tomatoes"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "كمون",
        "nameEn": "cumin",
        "aliases": [
          "كمون",
          "cumin"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "شطة",
        "nameEn": "chili",
        "aliases": [
          "شطة",
          "شطة حمراء",
          "فلفل حار",
          "chili"
        ],
        "quantity": "حسب الرغبة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "legumes"
  },
  {
    "slug": "sahlab",
    "nameAr": "سحلب",
    "nameEn": "Sahlab",
    "descriptionAr": "سحلب من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Sahlab is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 15,
    "cookTime": 20,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "لبن",
        "nameEn": "milk",
        "aliases": [
          "لبن",
          "حليب",
          "milk"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "نشا",
        "nameEn": "cornstarch",
        "aliases": [
          "نشا",
          "نشا ذرة",
          "cornstarch"
        ],
        "quantity": "2 ملعقة كبيرة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "جوز هند",
        "nameEn": "coconut",
        "aliases": [
          "جوز هند",
          "جوز الهند",
          "coconut"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "مكسرات",
        "nameEn": "nuts",
        "aliases": [
          "مكسرات",
          "لوز",
          "بندق",
          "nuts"
        ],
        "quantity": "¼ كوب",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "ramadan-khoshaf",
    "nameAr": "خشاف رمضان",
    "nameEn": "Ramadan Khoshaf",
    "descriptionAr": "خشاف رمضان من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Ramadan Khoshaf is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 20,
    "cookTime": 30,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "عجوة",
        "nameEn": "date paste",
        "aliases": [
          "عجوة",
          "تمر",
          "بلح",
          "date paste",
          "dates"
        ],
        "quantity": "1 كوب",
        "required": true
      },
      {
        "nameAr": "زبيب",
        "nameEn": "raisins",
        "aliases": [
          "زبيب",
          "raisins"
        ],
        "quantity": "¼ كوب",
        "required": true
      },
      {
        "nameAr": "مكسرات",
        "nameEn": "nuts",
        "aliases": [
          "مكسرات",
          "لوز",
          "بندق",
          "nuts"
        ],
        "quantity": "¼ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "carob-with-cinnamon",
    "nameAr": "مشروب الخروب بالقرفة",
    "nameEn": "Carob with Cinnamon",
    "descriptionAr": "مشروب الخروب بالقرفة من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Carob with Cinnamon is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 25,
    "cookTime": 40,
    "servings": 3,
    "ingredients": [
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "قرفة",
        "nameEn": "cinnamon",
        "aliases": [
          "قرفة",
          "cinnamon"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "orange-and-carrot-juice",
    "nameAr": "عصير برتقال بالجزر",
    "nameEn": "Orange and Carrot Juice",
    "descriptionAr": "عصير برتقال بالجزر من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Orange and Carrot Juice is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 30,
    "cookTime": 50,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "برتقال",
        "nameEn": "orange",
        "aliases": [
          "برتقال",
          "orange"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "جزر",
        "nameEn": "carrot",
        "aliases": [
          "جزر",
          "carrot",
          "carrots"
        ],
        "quantity": "1 حبة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  },
  {
    "slug": "egyptian-lemonade",
    "nameAr": "ليمونادة مصرية",
    "nameEn": "Egyptian Lemonade",
    "descriptionAr": "ليمونادة مصرية من الأكلات المصرية المنزلية المحبوبة. تُحضّر بمكونات بسيطة وخطوات واضحة، ويمكن تعديل التوابل حسب الذوق.",
    "descriptionEn": "Egyptian Lemonade is a familiar home-style Egyptian dish prepared with accessible ingredients and a straightforward method.",
    "category": "Drinks & Seasonal",
    "categoryAr": "مشروبات وموسميات",
    "subcategory": "مشروبات ومناسبات",
    "region": null,
    "prepTime": 15,
    "cookTime": 60,
    "servings": 4,
    "ingredients": [
      {
        "nameAr": "ليمون",
        "nameEn": "lemon",
        "aliases": [
          "ليمون",
          "ليمونة",
          "lemon",
          "lemons"
        ],
        "quantity": "2 حبة",
        "required": true
      },
      {
        "nameAr": "سكر",
        "nameEn": "sugar",
        "aliases": [
          "سكر",
          "sugar"
        ],
        "quantity": "½ كوب",
        "required": true
      },
      {
        "nameAr": "ماء",
        "nameEn": "water",
        "aliases": [
          "ماء",
          "مياه",
          "water"
        ],
        "quantity": "حسب الحاجة",
        "required": true
      },
      {
        "nameAr": "نعناع",
        "nameEn": "mint",
        "aliases": [
          "نعناع",
          "mint"
        ],
        "quantity": "½ حزمة",
        "required": true
      },
      {
        "nameAr": "ملح",
        "nameEn": "salt",
        "aliases": [
          "ملح",
          "salt"
        ],
        "quantity": "حسب الرغبة",
        "required": false
      },
      {
        "nameAr": "فلفل أسود",
        "nameEn": "black pepper",
        "aliases": [
          "فلفل أسود",
          "فلفل",
          "black pepper",
          "pepper"
        ],
        "quantity": "½ ملعقة صغيرة",
        "required": false
      }
    ],
    "instructionsAr": [
      "حضّري المكونات واغسلي أو انقعي ما يحتاج إلى ذلك.",
      "ضعي المكونات في إناء مناسب وأضيفي الماء أو اللبن والسكر أو التوابل حسب نوع الوصفة.",
      "قلّبي واتركي الخليط حتى تذوب المكونات وتتجانس النكهة، ثم ارفعيه عن النار عند الوصول للقوام المطلوب.",
      "قدّمي المشروب باردًا أو ساخنًا حسب طبيعته، مع التزيين المناسب إن رغبتِ."
    ],
    "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80",
    "tags": [
      "drinks & seasonal"
    ],
    "mainProtein": "none"
  }
];

recipes.forEach((recipe) => {
  recipe.imageUrl = `/images/recipes/${recipe.slug}.svg`;
});

async function seedDatabase() {
  try {
    if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing in .env");
    await mongoose.connect(process.env.MONGODB_URI);
    // Upsert by slug: update existing recipes and add missing ones without deleting the collection.
    const operations = recipes.map((recipe) => ({
      updateOne: {
        filter: { slug: recipe.slug },
        update: { $set: recipe },
        upsert: true
      }
    }));
    const result = await Recipe.bulkWrite(operations);
    console.log(
      `Seed complete: ${recipes.length} recipes processed ` +
      `(${result.upsertedCount} inserted, ${result.modifiedCount} updated).`
    );
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();

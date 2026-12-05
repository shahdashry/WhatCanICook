const mongoose = require("mongoose");

const ingredientSchema = new mongoose.Schema({
  nameAr: { type: String, required: true },
  nameEn: { type: String, required: true },
  aliases: { type: [String], default: [] },
  quantity: { type: String, default: "" },
  required: { type: Boolean, default: true }
}, { _id: false });

const recipeSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  nameAr: { type: String, required: true },
  nameEn: { type: String, required: true },
  descriptionAr: { type: String, required: true },
  descriptionEn: { type: String, required: true },
  category: { type: String, required: true, index: true },
  categoryAr: { type: String, required: true },
  subcategory: { type: String, default: "" },


  mainProtein: {
    type: String,
    enum: [
      "chicken",
      "beef",
      "meat",
      "pigeon",
      "shrimp",
      "seafood",
      "fish",
      "egg",
      "liver",
      "sausage",
      "pastrami",
      "legumes",
      "cheese",
      "none"
    ],
    default: "none",
    index: true
  },


  region: { type: String, default: null },
  prepTime: { type: Number, required: true },
  cookTime: { type: Number, required: true },
  servings: { type: Number, required: true },
  ingredients: { type: [ingredientSchema], required: true },
  instructionsAr: { type: [String], required: true },
  imageUrl: { type: String, default: "" },
  tags: { type: [String], default: [] }
}, { timestamps: true });

module.exports = mongoose.model("Recipe", recipeSchema);

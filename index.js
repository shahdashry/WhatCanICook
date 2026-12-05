require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const recipeRoutes = require("./routes/recipes");
const aiRecipeRoutes = require("./routes/aiRecipes");
const mealDbRecipeRoutes = require("./routes/mealDbRecipes");
const fifiRecipeRoutes = require("./routes/fifiRecipes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/recipes", recipeRoutes);
app.use("/api/ai-recipes", aiRecipeRoutes);
app.use("/api/external-recipes", mealDbRecipeRoutes);
app.use("/api/fifi-recipes", fifiRecipeRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

// Central error handler keeps API errors readable.
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: "حدث خطأ في الخادم. حاولي مرة أخرى." });
});

async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing. Add it to your .env file.");
    }
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully.");
    app.listen(PORT, () => console.log(`Website running at http://localhost:${PORT}`));
  } catch (error) {
    console.error("Could not start the application:", error.message);
    process.exit(1);
  }
}

startServer();

# 🍲 What Can I Cook? – أطبخ إيه النهارده؟

A full-stack Egyptian recipes discovery platform that helps users decide what to cook based on the ingredients they already have at home.

مشروع Full-Stack يساعدك تكتشف وصفات مصرية مناسبة للمكونات الموجودة عندك في البيت، وتتعرف على المكونات الناقصة ونسبة تطابق كل وصفة.

## ✨ Features

- Search for recipes using available ingredients.
- Discover Egyptian recipes by category.
- Calculate ingredient matching percentages.
- Display missing ingredients.
- Explore similar recipes when there is no exact match.
- Save favorite recipes using browser localStorage.
- View recipe details, ingredients, and cooking instructions.
- REST API for recipe retrieval and ingredient matching.

## 🛠️ Technologies

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| API Communication | Fetch API, REST API |
| Favorites | Browser localStorage |

## 📁 Project Structure

```text
WhatCanICook/
│
├── models/              # MongoDB data models
├── routes/              # Express API routes
├── public/              # Frontend files and assets
│   ├── css/
│   ├── js/
│   └── images/
│
├── .env.example         # Environment variables template
├── .gitignore
├── index.js             # Application entry point
├── seed.js              # Initial recipes data
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Requirements

Before running the project, install:

- [Node.js (LTS)](https://nodejs.org/)
- MongoDB Community Server or a MongoDB Atlas database.

## 🚀 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/shahdashry/WhatCanICook.git
```

### 2. Open the project folder

```bash
cd WhatCanICook
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a template.

Configure your own database connection:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=3000
```

If the application uses an AI service, add its API key using the exact variable name expected by the project.

**Important:** Never share your `.env` file, database credentials, or API keys. Each developer should use their own credentials.

### 5. Seed the database

```bash
npm run seed
```

This command initializes the recipes collection with the project's initial dataset (165 recipes).

**Warning:** The seed script clears the project's `recipes` collection before inserting the initial data. Do not run it against a database containing data you want to keep.

### 6. Start the application

```bash
npm start
```

Open your browser:

```text
http://localhost:3000
```

### Development mode

```bash
npm run dev
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Server and database health |
| GET | `/api/recipes` | Retrieve all recipes |
| GET | `/api/recipes?category=Breakfast` | Filter recipes by category |
| GET | `/api/recipes/:id` | Retrieve a recipe by ID or slug |
| GET | `/api/recipes/search?q=فول` | Search recipes by name or description |
| POST | `/api/recipes/search` | Match recipes using available ingredients |

### Example POST Request

Endpoint:

```text
POST /api/recipes/search
```

Request body:

```json
{
  "ingredients": ["طماطم", "بصل", "بيض", "زيت"],
  "category": "Breakfast"
}
```

## 🧮 Ingredient Matching Logic

The matching percentage is calculated using:

```text
Matching Percentage =
(Available Required Ingredients / Total Required Ingredients) × 100
```

- Optional ingredients such as salt, water, and pepper are excluded from the calculation.
- Arabic and English ingredient aliases are supported.
- Ingredient matching uses normalized exact comparisons to reduce false matches.
- Recipes with a match of 90% or higher appear in the main results.
- Other relevant recipes appear in the similar recipes section.

## 🔄 Application Workflow

1. The user enters available ingredients.
2. Frontend JavaScript sends a request using Fetch API.
3. Express receives the request through the recipes route.
4. Mongoose retrieves recipes from MongoDB.
5. The matching logic calculates compatibility and missing ingredients.
6. The backend returns JSON results.
7. Frontend JavaScript displays recipe cards.
8. Favorite recipes are saved in localStorage.

## 🗄️ Database Notes

- Initial dataset: 165 recipes.
- Recipes are organized into 11 groups.
- Ingredient names, quantities, and cooking instructions can be expanded and reviewed.
- Each developer should configure their own MongoDB database.

## 🖼️ Images

Some recipe images currently use shared temporary Unsplash images. Replace them with suitable, properly licensed images if accurate recipe-specific photography is required.

## 🔐 Security Notes

- `.env` is excluded from Git using `.gitignore`.
- `.env.example` contains configuration placeholders.
- Never commit database connection strings or API keys.
- Use your own development credentials.

## 🎓 Project Purpose

This project was developed as a learning project to practice full-stack web development, REST API design, database integration, and frontend-backend communication.

## 👩‍💻 Author

**Shahd Ashry**

GitHub: [@shahdashry](https://github.com/shahdashry)

## 📌 Repository

[WhatCanICook on GitHub](https://github.com/shahdashry/WhatCanICook)

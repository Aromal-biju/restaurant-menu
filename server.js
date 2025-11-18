/**
 * server.js
 * Restaurant Menu Display API
 *
 * Run: npm install
 *      npm start
 *
 * Serves:
 *  - API endpoints on port 3000
 *  - Static frontend from ./public
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

/**
 * In-memory menu data
 * Each item includes: id, name, category, price (INR), isVegetarian, description
 */
const menuItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Main Course",
    price: 350,
    isVegetarian: true,
    description: "Classic pizza with tomato sauce, fresh basil and mozzarella."
  },
  {
    id: 2,
    name: "Butter Chicken",
    category: "Main Course",
    price: 420,
    isVegetarian: false,
    description: "Creamy tomato gravy cooked with tender chicken pieces."
  },
  {
    id: 3,
    name: "Paneer Tikka",
    category: "Appetizer",
    price: 260,
    isVegetarian: true,
    description: "Chargrilled marinated cottage cheese with bell peppers."
  },
  {
    id: 4,
    name: "Garlic Bread",
    category: "Appetizer",
    price: 150,
    isVegetarian: true,
    description: "Toasted baguette with garlic butter and herbs."
  },
  {
    id: 5,
    name: "Gulab Jamun",
    category: "Dessert",
    price: 120,
    isVegetarian: true,
    description: "Soft milk-solid dumplings soaked in cardamom syrup."
  },
  {
    id: 6,
    name: "Fish Fry",
    category: "Main Course",
    price: 380,
    isVegetarian: false,
    description: "Crispy pan-fried local fish with spices and lemon."
  },
  {
    id: 7,
    name: "Lemon Iced Tea",
    category: "Beverage",
    price: 100,
    isVegetarian: true,
    description: "Refreshing iced tea with lemon and a hint of mint."
  }
];

/**
 * GET /menu
 * Returns all menu items
 */
app.get('/menu', (req, res) => {
  res.json(menuItems);
});

/**
 * GET /menu/vegetarian
 * Returns only vegetarian menu items (isVegetarian === true)
 */
app.get('/menu/vegetarian', (req, res) => {
  const vegItems = menuItems.filter(item => item.isVegetarian === true);
  res.json(vegItems);
});

/**
 * GET /menu/categories
 * Returns unique categories with item counts
 * Response: { categories: [ { name: "Appetizer", itemCount: 2 }, ... ] }
 */
app.get('/menu/categories', (req, res) => {
  const categoryCounts = menuItems.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const categories = Object.entries(categoryCounts).map(([name, itemCount]) => ({ name, itemCount }));
  res.json({ categories });
});

/**
 * Start server
 */
app.listen(PORT, () => {
  console.log(`Restaurant Menu API server started on http://localhost:${PORT}`);
});

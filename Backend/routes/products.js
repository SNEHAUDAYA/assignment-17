const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Dummy products
const products = [
  { id: 1, name: "Laptop", price: 55000 },
  { id: 2, name: "Smartphone", price: 25000 },
  { id: 3, name: "Headphones", price: 3000 },
  { id: 4, name: "Keyboard", price: 1500 },
  { id: 5, name: "Monitor", price: 12000 }
];

// Get all products (Protected)
router.get("/", authMiddleware, (req, res) => {
  res.json(products);
});

module.exports = router;

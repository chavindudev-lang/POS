const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

// Debug log to check if route is loaded
console.log("Products route loaded");

const productsFile = path.join(__dirname, "../data/products.json");

// GET all products
router.get("/", (req, res) => {
    const products = JSON.parse(fs.readFileSync(productsFile));
    res.json(products);
});

module.exports = router;
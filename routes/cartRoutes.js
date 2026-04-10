const express = require("express");
const router = express.Router();

let cart = require("../data/cart");
const products = require("../data/products");


// POST /cart → Add product
router.post("/", (req, res) => {
  const { productId, quantity } = req.body;

  const product = products.find(p => p.id == productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const existingItem = cart.find(item => item.productId == productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }

  res.status(201).json({ message: "Product added to cart", cart });
});

// PUT /cart/:id → Update quantity
router.put("/:id", (req, res) => {
  const { quantity } = req.body;

  const item = cart.find(i => i.productId == req.params.id);

  if (!item) {
    return res.status(404).json({ message: "Cart item not found" });
  }

  if (quantity < 1) {
    return res.status(400).json({ message: "Quantity must be at least 1" });
  }

  item.quantity = quantity;

  res.status(200).json({ message: "Cart updated", cart });
});

// DELETE /cart/:id → Remove item
router.delete("/:id", (req, res) => {
  const index = cart.findIndex(i => i.productId == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Cart item not found" });
  }

  cart.splice(index, 1);

  res.status(200).json({ message: "Item removed", cart });
});

module.exports = router;
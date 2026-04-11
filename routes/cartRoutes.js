const express = require("express");
const router = express.Router();

const Cart = require("../models/Cart");
const Product = require("../models/Product");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/",authMiddleware,  async (req, res) => {
  const cart = await Cart.find().populate("productId");
  res.status(200).json(cart);
});

// POST /cart 
router.post("/", authMiddleware, async (req, res) => {
  const { productId, quantity } = req.body;

  const product = await Product.findById(productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  let existingItem = await Cart.findOne({ productId });

  if (existingItem) {
    existingItem.quantity += quantity;
    await existingItem.save();
  } else {
    await Cart.create({ productId, quantity });
  }

  res.status(201).json({ message: "Product added to cart" });
});

// PUT /cart/:id 
router.put("/:id", authMiddleware, async (req, res) => {
  const { quantity } = req.body;

  if (quantity < 1) {
    return res.status(400).json({ message: "Quantity must be at least 1" });
  }

  const item = await Cart.findById(req.params.id);

  if (!item) {
    return res.status(404).json({ message: "Cart item not found" });
  }

  item.quantity = quantity;
  await item.save();

  res.status(200).json({ message: "Cart updated" });
});

// DELETE /cart/:id → Remove item
router.delete("/:id", authMiddleware, async (req, res) => {
  const item = await Cart.findById(req.params.id);

  if (!item) {
    return res.status(404).json({ message: "Cart item not found" });
  }

  await item.deleteOne();

  res.status(200).json({ message: "Item removed" });
});

module.exports = router;
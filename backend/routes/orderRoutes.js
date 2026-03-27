const express = require("express");
const Order = require("../models/Order");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { items, totalPrice, address } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    if (!address || !address.trim()) {
      return res.status(400).json({ message: "Address is required" });
    }

    const order = await Order.create({
      user: req.user.id,
      items,
      totalPrice,
      address: address.trim(),
    });

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.log("ORDER CREATE ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/my-orders", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.log("GET ORDERS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
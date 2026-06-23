const express = require("express");
const {
  getCart,
  addToCart,
  updateCartQuantity,
  removeCartItem
} = require("../controllers/cartController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getCart);
router.post("/", protect, addToCart);
router.put("/:id", protect, updateCartQuantity);
router.delete("/:id", protect, removeCartItem);

module.exports = router;
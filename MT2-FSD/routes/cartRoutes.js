const express = require("express");
const router = express.Router();

const {
    addToCart,
    getCart,
    updateCart,
    deleteCart
} = require("../controllers/cartController");

// Cart Routes
router.post("/", addToCart);
router.get("/:userName", getCart);
router.put("/:id", updateCart);
router.delete("/:id", deleteCart);

module.exports = router;
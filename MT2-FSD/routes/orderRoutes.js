const express = require("express");
const router = express.Router();

const {
    placeOrder,
    getAllOrders,
    getOrderById
} = require("../controllers/orderController");

// Order Routes
router.post("/", placeOrder);
router.get("/", getAllOrders);
router.get("/:id", getOrderById);

module.exports = router;
const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// POST - Add to Cart
const addToCart = async (req, res) => {
    try {
        const { userName, productId, quantity } = req.body;

        if (!userName || !productId || !Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({ message: "Please provide valid userName, productId and quantity" });
        }

        if (!mongoose.isValidObjectId(productId)) {
            return res.status(400).json({ message: "Invalid product ID" });
        }

        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: "Product not found" });

        if (quantity > product.stock) {
            return res.status(400).json({ message: "Insufficient product stock" });
        }

        const cartItem = await Cart.create({ userName, productId, quantity });

        res.status(201).json({ message: "Product added to cart successfully", cartItem });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET - View Cart
const getCart = async (req, res) => {
    try {
        const cart = await Cart.find({ userName: req.params.userName }).populate("productId");
        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// PUT - Update Cart Quantity
const updateCart = async (req, res) => {
    try {
        const { quantity } = req.body;

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({ message: "Quantity must be a positive integer" });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid cart ID" });
        }

        const cartItem = await Cart.findById(req.params.id);
        if (!cartItem) return res.status(404).json({ message: "Cart item not found" });

        const product = await Product.findById(cartItem.productId);
        if (!product) return res.status(404).json({ message: "Product not found" });

        if (quantity > product.stock) {
            return res.status(400).json({ message: "Insufficient product stock" });
        }

        cartItem.quantity = quantity;
        await cartItem.save();

        res.status(200).json({ message: "Cart updated successfully", cartItem });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE - Remove Cart Item
const deleteCart = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid cart ID" });
        }

        const cartItem = await Cart.findByIdAndDelete(req.params.id);
        if (!cartItem) return res.status(404).json({ message: "Cart item not found" });

        res.status(200).json({ message: "Cart item removed successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { addToCart, getCart, updateCart, deleteCart };
const mongoose = require("mongoose");
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// POST - Place New Order
const placeOrder = async (req, res) => {
    const deductedProducts = [];
    let createdOrder = null;

    try {
        const { userName } = req.body;

        if (!userName) {
            return res.status(400).json({
                message: "Username is required"
            });
        }

        const cartItems = await Cart.find({ userName });

        if (cartItems.length === 0) {
            return res.status(400).json({
                message: "Cart is empty"
            });
        }

        const productMap = new Map();

        for (const item of cartItems) {
            const key = item.productId.toString();
            const existing = productMap.get(key);

            productMap.set(key, {
                productId: item.productId,
                quantity: (existing ? existing.quantity : 0) + item.quantity
            });
        }

        const orderProducts = [];
        let totalAmount = 0;

        for (const item of productMap.values()) {
            const product = await Product.findById(item.productId);

            if (!product) {
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({
                    message: `Insufficient stock for ${product.productName}`
                });
            }

            orderProducts.push({
                productId: product._id,
                productName: product.productName,
                price: product.price,
                quantity: item.quantity
            });

            totalAmount += product.price * item.quantity;
        }

        for (const item of orderProducts) {
            const updatedProduct = await Product.findOneAndUpdate(
                {
                    _id: item.productId,
                    stock: { $gte: item.quantity }
                },
                {
                    $inc: { stock: -item.quantity }
                },
                { new: true }
            );

            if (!updatedProduct) {
                return res.status(400).json({
                    message: `Stock unavailable for ${item.productName}`
                });
            }

            deductedProducts.push(item);
        }

        createdOrder = await Order.create({
            userName,
            products: orderProducts,
            totalAmount,
            orderStatus: "Placed"
        });

        await Cart.deleteMany({ userName });

        res.status(201).json({
            message: "Order placed successfully",
            order: createdOrder
        });

    } catch (error) {
        try {
            for (const item of deductedProducts) {
                await Product.findByIdAndUpdate(item.productId, {
                    $inc: { stock: item.quantity }
                });
            }

            if (createdOrder) {
                await Order.findByIdAndDelete(createdOrder._id);
            }
        } catch (rollbackError) {
            console.error("Order rollback failed:", rollbackError.message);
        }

        res.status(500).json({
            message: "Failed to place order",
            error: error.message
        });
    }
};

// GET - All Orders
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("products.productId");

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET - Order By ID
const getOrderById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Order ID"
            });
        }

        const order = await Order.findById(req.params.id)
            .populate("products.productId");

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json(order);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    placeOrder,
    getAllOrders,
    getOrderById
};
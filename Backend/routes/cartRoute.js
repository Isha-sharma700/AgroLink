// routes/cartRoutes.js
const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');

// Protect all cart routes

// Cart routes
router.get('/', cartController.getCartItems);
router.post('/', cartController.addToCart);
router.patch('/:cartItemId', cartController.updateQuantity);
router.delete('/:cartItemId', cartController.removeFromCart);
router.delete('/', cartController.clearCart);

module.exports = router;

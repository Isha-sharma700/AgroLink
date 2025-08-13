// controllers/cartController.js
const CartItem = require('../models/cart'); // Assuming CartItem is the model for cart items

exports.getCartItems = async (req, res) => {
  try {
    const cartItems = await CartItem.find({ userId: req.user._id }).populate('productId');
    
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    res.json({
      success: true,
      data: cartItems,
      meta: {
        totalItems,
        subtotal,
        deliveryFee: subtotal >= 25 ? 0 : 4.99,
        total: subtotal >= 25 ? subtotal : subtotal + 4.99
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error retrieving cart items' });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    
    const existingItem = await CartItem.findOne({ productId, userId: req.user._id });

    if (existingItem) {
      existingItem.quantity += quantity;
      await existingItem.save();
    } else {
      const newItem = new CartItem({
        productId,
        userId: req.user._id,
        quantity,
        price: req.body.price, // Assuming price is sent in the request
        name: req.body.name, // Assuming name is sent in the request
        farmerName: req.body.farmerName, // Assuming farmerName is sent in the request
        image: req.body.image // Assuming image is sent in the request
      });
      await newItem.save();
    }

    res.status(201).json({ success: true, message: 'Item added to cart' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error adding to cart' });
  }
};

exports.updateQuantity = async (req, res) => {
  try {
    const { cartItemId } = req.params;
    const { quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({ success: false, message: 'Quantity must be at least 1' });
    }

    const cartItem = await CartItem.findOneAndUpdate(
      { _id: cartItemId, userId: req.user._id },
      { quantity },
      { new: true }
    );

    if (!cartItem) {
      return res.status(404).json({ success: false, message: 'Cart item not found' });
    }

    res.json({ success: true, message: 'Quantity updated', data: cartItem });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error updating quantity' });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const { cartItemId } = req.params;

    const cartItem = await CartItem.findOneAndDelete({ _id: cartItemId, userId: req.user._id });

    if (!cartItem) {
      return res.status(404).json({ success: false, message: 'Cart item not found' });
    }

    res.json({ success: true, message: 'Item removed from cart' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error removing from cart' });
  }
};

exports.clearCart = async (req, res) => {
  try {
    await CartItem.deleteMany({ userId: req.user._id });
    res.json({ success: true, message: 'Cart cleared' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error clearing cart' });
  }
};

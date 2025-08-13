const Order = require('../models/order');
const Cart = require('../models/cart');

exports.placeOrder = async (req, res) => {
  try {
    const { userId, shippingInfo, paymentMethod } = req.body;

    if (!userId) {
      return res.status(400).json({ error: 'Missing user ID' });
    }

    const cart = await Cart.findOne({ userId });

    if (!cart || !Array.isArray(cart.items) || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty or invalid' });
    }

    // Calculate delivery fee and total if not present
    const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = subtotal >= 25 ? 0 : 4.99;
    const total = subtotal + deliveryFee;

    const newOrder = new Order({
      userId,
      items: cart.items,
      shippingInfo,
      paymentMethod,
      deliveryFee,
      total
    });

    await newOrder.save();
    await Cart.findOneAndDelete({ userId }); // Clear cart after order

    console.log(`✅ Order placed for user ${userId}:`, newOrder._id);
    res.status(201).json({ message: 'Order placed successfully', orderId: newOrder._id });
  } catch (err) {
    console.error('❌ Order placement failed:', err.message);
    res.status(500).json({ error: 'Order placement failed' });
  }
};

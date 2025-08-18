import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';


const Cart = () => {
  const { items, updateQuantity, removeFromCart, getTotalPrice, getTotalItems } = useCart();
  const { user } = useAuth();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 mb-4" />
          <h2 className="text-2xl font-bold">Your cart is empty</h2>
          <p className="mt-2">Looks like you haven't added any items to your cart yet.</p>
          <Link to="/products" className="mt-4 inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            Start Shopping
            <ArrowRight className="ml-2" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white shadow-md rounded-lg p-6">
        <div className="mb-4">
          <h1 className="text-3xl font-semibold">Shopping Cart</h1>
          <p className="text-gray-600">{getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'} in your cart</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Cart Items */}
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between bg-gray-100 p-4 rounded-lg">
                <div className="flex items-center">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold">{item.name}</h3>
                    <p className="text-gray-500">from {item.farmerName}</p>
                    <p className="text-gray-700">₹{item.price.toFixed(2)} per lb</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="flex items-center border border-gray-300 rounded">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 text-gray-600 hover:bg-gray-200">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 text-gray-600 hover:bg-gray-200">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button onClick={() => removeFromCart(item.id)} className="ml-4 text-red-600 hover:text-red-800">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="text-lg font-semibold">Order Summary</h3>
            <div className="mt-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{getTotalPrice().toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between mt-2">
                <span>Delivery Fee</span>
                <span>
                  {getTotalPrice() >= 25 ? (
                    <span className="text-green-600 font-semibold">FREE</span>
                  ) : (
                    '₹4.99'
                  )}
                </span>
              </div>
              
              {getTotalPrice() < 25 && (
                <div className="mt-2 text-red-600">
                  Add ₹{(25 - getTotalPrice()).toFixed(2)} more for free delivery!
                </div>
              )}
              
              <div className="flex justify-between mt-4 font-bold">
                <span>Total</span>
                <span>₹{(getTotalPrice() + (getTotalPrice() >= 25 ? 0 : 4.99)).toFixed(2)}</span>
              </div>
            </div>

            {user ? (
              <Link to="/checkout" className="mt-4 inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                Proceed to Checkout
                <ArrowRight className="ml-2" />
              </Link>
            ) : (
              <div className="mt-4">
                <Link to="/login" className="text-blue-500 hover:underline">Sign in to Checkout</Link>
                <p className="mt-2 text-gray-600">
                  New customer? <Link to="/register" className="text-blue-500 hover:underline">Create an account</Link>
                </p>
              </div>
            )}

            <div className="mt-4">
              <Link to="/products" className="inline-flex items-center px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400">Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

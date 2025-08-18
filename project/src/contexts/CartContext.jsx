// import React, { useState, useEffect, useContext, createContext } from "react";

// const CartContext = createContext(undefined);

// export const useCart = () => {
//   const context = useContext(CartContext);
//   if (!context) {
//     throw new Error("useCart must be used within a CartProvider");
//   }
//   return context;
// };

// export const CartProvider = ({ children }) => {
//   const [items, setItems] = useState([]);

//   // Load cart from localStorage
//   useEffect(() => {
//     try {
//       const storedCart = localStorage.getItem("cart");
//       if (storedCart && storedCart !== "undefined") {
//         const parsedCart = JSON.parse(storedCart);
//         if (Array.isArray(parsedCart)) {
//           setItems(parsedCart);
//         } else {
//           console.warn("Cart data is not an array. Resetting.");
//           localStorage.removeItem("cart");
//         }
//       }
//     } catch (error) {
//       console.error("Failed to parse cart from localStorage:", error);
//       localStorage.removeItem("cart");
//     }
//   }, []);

//   // Save cart to localStorage
//   useEffect(() => {
//     try {
//       localStorage.setItem("cart", JSON.stringify(items));
//     } catch (error) {
//       console.error("Failed to save cart to localStorage:", error);
//     }
//   }, [items]);

//   const addToCart = (newItem) => {
//     setItems((prevItems) => {
//       const existingItem = prevItems.find((item) => item.id === newItem.id);
//       if (existingItem) {
//         return prevItems.map((item) =>
//           item.id === newItem.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }
//       return [...prevItems, { ...newItem, quantity: 1 }];
//     });
//   };

//   const removeFromCart = (id) => {
//     setItems((prevItems) => prevItems.filter((item) => item.id !== id));
//   };

//   const updateQuantity = (id, quantity) => {
//     if (quantity <= 0) {
//       removeFromCart(id);
//     } else {
//       setItems((prevItems) =>
//         prevItems.map((item) =>
//           item.id === id ? { ...item, quantity } : item
//         )
//       );
//     }
//   };

//   const clearCart = () => {
//     setItems([]);
//   };

//   const getTotalPrice = () => {
//     return items.reduce((total, item) => total + item.price * item.quantity, 0);
//   };

//   const getTotalItems = () => {
//     return items.reduce((total, item) => total + item.quantity, 0);
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         items,
//         addToCart,
//         removeFromCart,
//         updateQuantity,
//         clearCart,
//         getTotalPrice,
//         getTotalItems,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };
//-----------------------------------------------------
import React, { useState, useEffect, useContext, createContext } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const { user } = useAuth();

  // Load cart from localStorage
 useEffect(() => {
  const storedCart = localStorage.getItem("cart");
  if (storedCart && storedCart !== "undefined") {
    const parsedCart = JSON.parse(storedCart);
    if (Array.isArray(parsedCart)) {
      setItems(parsedCart);
    } else {
      localStorage.removeItem("cart");
    }
  }
}, [user?.id]); // Reload cart when user changes


  // Save cart to localStorage and MongoDB
  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(items));

      if (user?.id && Array.isArray(items)) {
        console.log("Cart payload:", { userId: user.id, items });

        axios.post("http://localhost:5000/api/cart/save", {
          userId: user.id,
          items
        })
        .then((response) => {
          console.log("Cart saved successfully:", response.data);
        })
        .catch((error) => {
          console.error("Failed to save cart:", error.response?.data || error.message);
        });
      } else {
        console.error("Cart not saved: missing user ID or items");
      }
    } catch (error) {
      console.error("Cart sync failed:", error);
    }
  }, [items, user]);

  const addToCart = (newItem) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === newItem.id);
      if (existing) {
        return prev.map((item) =>
          item.id === newItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => setItems([]);

  const getTotalPrice = () =>
    items.reduce((total, item) => total + item.price * item.quantity, 0);

  const getTotalItems = () =>
    items.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalPrice,
        getTotalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

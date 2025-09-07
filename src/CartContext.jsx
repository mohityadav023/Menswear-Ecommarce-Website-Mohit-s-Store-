import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]); // ✅ Add orders state

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || []; // ✅ Load orders
    console.log("Loading cart from localStorage:", storedCart);
    setCart(storedCart);
    setOrders(storedOrders);
  }, []);

  const addToCart = (product, size = "M", quantity = 1) => {
    console.log("addToCart called with:", { product, size, quantity });
    
    const cartId = `${product.id}_${size}`;
    console.log("Generated cartId:", cartId);
    
    const existingItemIndex = cart.findIndex(item => item.cartId === cartId);
    console.log("Existing item index:", existingItemIndex);
    console.log("Current cart before adding:", cart);
    
    let updatedCart;
    
    if (existingItemIndex !== -1) {
      updatedCart = cart.map((item, index) => 
        index === existingItemIndex 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
      console.log("Updated existing item, new cart:", updatedCart);
    } else {
      const newItem = {
        cartId: cartId,
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        size: size,
        quantity: quantity,
        brand: product.brand,
        color: product.color,
      };
      console.log("Creating new item:", newItem);
      updatedCart = [...cart, newItem];
      console.log("New cart with added item:", updatedCart);
    }
    
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    
    console.log("Final cart state:", updatedCart);
    console.log("Saved to localStorage:", JSON.parse(localStorage.getItem("cart")));
  };

  const removeFromCart = (cartId) => {
    console.log("removeFromCart called with cartId:", cartId);
    const updatedCart = cart.filter((item) => item.cartId !== cartId);
    console.log("Cart after removal:", updatedCart);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const getCartCount = () => {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    console.log("Cart count calculated:", count, "from cart:", cart);
    return count;
  };

  const updateQuantity = (cartId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(cartId);
      return;
    }
    
    const updatedCart = cart.map(item => 
      item.cartId === cartId ? { ...item, quantity: newQuantity } : item
    );
    
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // ✅ Add clearCart function
  const clearCart = () => {
    console.log("Clearing cart...");
    setCart([]);
    localStorage.setItem("cart", JSON.stringify([]));
    console.log("Cart cleared successfully");
  };

  // ✅ Add function to move cart items to orders
  const moveCartToOrders = (orderDetails) => {
    console.log("Moving cart to orders...");
    
    const newOrder = {
      id: Date.now(), // Simple ID generation
      orderDate: new Date().toISOString(),
      items: [...cart],
      totalAmount: orderDetails.totalAmount || cart.reduce((total, item) => total + (item.price * item.quantity), 0),
      status: "Completed",
      paymentMethod: orderDetails?.paymentMethod || "Card",
      ...orderDetails
    };
    
    const updatedOrders = [...orders, newOrder];
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    
    // Clear cart after moving to orders
    clearCart();
    
    console.log("Order created:", newOrder);
    console.log("Updated orders:", updatedOrders);
    
    return newOrder;
  };

  return (
    <CartContext.Provider value={{ 
      cart, 
      orders, 
      addToCart, 
      removeFromCart, 
      getCartCount,
      updateQuantity,
      clearCart, // ✅ Expose clearCart function
      moveCartToOrders // ✅ Expose moveCartToOrders function
    }}>
      {children}
    </CartContext.Provider>
  );
};

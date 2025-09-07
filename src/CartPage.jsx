import React, { useContext } from "react";
import { CartContext } from "./CartContext";
import { Link, useNavigate } from "react-router-dom";
import "./cart.css";

function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);
  const navigate = useNavigate();

  // Calculate totals
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const deliveryCharge = subtotal > 999 ? 0 : 99;
  const tax = Math.floor(subtotal * 0.18); // 18% GST
  const total = subtotal + deliveryCharge + tax;

  const handleQuantityChange = (cartId, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(cartId, newQuantity);
  };

  const handleProceedToPayment = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    // Navigate to payment page (you'll need to create this route)
    navigate("/payment");
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added any items to your cart yet.</p>
          <Link to="/home" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="background-animation">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
        <div className="floating-square square-1"></div>
        <div className="floating-square square-2"></div>
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
      </div>

      <div className="cart-container">
        <div className="cart-header">
          <Link to="/home" className="back-btn">
            <span className="back-icon">←</span>
            Continue Shopping
          </Link>
          <h1 className="cart-title">Your Shopping Cart</h1>
          <p className="cart-subtitle">Review your items before checkout</p>
        </div>

        <div className="cart-content">
          {/* Cart Items Section */}
          <div className="cart-items-section">
            <div className="cart-items-header">
              <h2>Items in Cart ({cart.length})</h2>
            </div>
            
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.cartId} className="cart-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  
                  <div className="item-details">
                    <h3 className="item-title">{item.title}</h3>
                    <p className="item-brand">{item.brand}</p>
                    <div className="item-specs">
                      <span className="item-size">Size: {item.size}</span>
                      <span className="item-color">Color: {item.color}</span>
                    </div>
                    <p className="item-price">₹{item.price}</p>
                  </div>

                  <div className="item-quantity">
                    <label>Quantity:</label>
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(item.cartId, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        −
                      </button>
                      <span className="quantity-display">{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(item.cartId, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="item-total">
                    <p className="item-total-price">₹{item.price * item.quantity}</p>
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(item.cartId)}
                    >
                      x
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary Section */}
          <div className="order-summary-section">
            <div className="order-summary">
              <h2>Order Summary</h2>
              
              <div className="summary-line">
                <span>Subtotal ({cart.reduce((total, item) => total + item.quantity, 0)} items)</span>
                <span>₹{subtotal}</span>
              </div>
              
              <div className="summary-line">
                <span>Delivery Charges</span>
                <span className={deliveryCharge === 0 ? "free-delivery" : ""}>
                  {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                </span>
              </div>
              
              {deliveryCharge === 0 && (
                <div className="free-delivery-message">
                  🎉 You saved ₹99 on delivery!
                </div>
              )}
              
              <div className="summary-line">
                <span>Tax (GST 18%)</span>
                <span>₹{tax}</span>
              </div>
              
              <div className="summary-divider"></div>
              
              <div className="summary-line total-line">
                <span>Total Amount</span>
                <span>₹{total}</span>
              </div>

              <div className="savings-info">
                <p>💰 You will save ₹{Math.floor(subtotal * 0.25)} with this order!</p>
              </div>

              <button 
                className="checkout-btn"
                onClick={handleProceedToPayment}
              >
                <span className="btn-text">Proceed to Payment</span>
                <span className="btn-icon">💳</span>
              </button>

              <div className="payment-security">
                <div className="security-item">
                  <span className="security-icon">🔒</span>
                  <span>Secure Payment</span>
                </div>
                <div className="security-item">
                  <span className="security-icon">↩️</span>
                  <span>Easy Returns</span>
                </div>
                <div className="security-item">
                  <span className="security-icon">🚚</span>
                  <span>Fast Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
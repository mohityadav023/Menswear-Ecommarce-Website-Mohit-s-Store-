import React, { useContext, useState } from "react";
import { CartContext } from "./CartContext";
import { Link, useNavigate } from "react-router-dom";
import ThankYouCard from "./thankyoucard";
import ValidationPopup from "./ValidationPopup";
import "./paymentpage.css";

function PaymentPage() {
  const { cart, clearCart, moveCartToOrders } = useContext(CartContext);
  const navigate = useNavigate();
  
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolderName: ''
  });
  const [showThankYou, setShowThankYou] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [showValidationPopup, setShowValidationPopup] = useState(false);
  const [validationMessage, setValidationMessage] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false); // ✅ Add processing state
  
  // Calculate totals
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const deliveryCharge = subtotal > 999 ? 0 : 99;
  const tax = Math.floor(subtotal * 0.18);
  const total = subtotal + deliveryCharge + tax;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    let formattedValue = value;
    
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\D/g, '').slice(0, 16);
    } else if (name === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
      if (formattedValue.length >= 2) {
        formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2);
      }
    } else if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3);
    }
    
    setCardDetails(prev => ({
      ...prev,
      [name]: formattedValue
    }));
  };

  const showValidationError = (message) => {
    setValidationMessage(message);
    setShowValidationPopup(true);
  };

  const validateCardDetails = () => {
    const { cardNumber, expiryDate, cvv, cardHolderName } = cardDetails;
    
    if (!cardNumber || cardNumber.length < 16) {
      showValidationError("Please enter a valid 16-digit card number");
      return false;
    }
    
    if (!expiryDate || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDate)) {
      showValidationError("Please enter a valid expiry date (MM/YY)");
      return false;
    }
    
    if (!cvv || cvv.length < 3) {
      showValidationError("Please enter a valid 3-digit CVV");
      return false;
    }
    
    if (!cardHolderName.trim()) {
      showValidationError("Please enter the cardholder name");
      return false;
    }
    
    return true;
  };

  // ✅ Updated payment handler with proper timing
  const handlePayment = () => {
    console.log("Payment button clicked!");
    
    if (!validateCardDetails()) {
      return;
    }

    if (cart.length === 0) {
      showValidationError("Your cart is empty!");
      return;
    }

    // ✅ Set processing state to prevent re-render issues
    setIsProcessingPayment(true);

    console.log("Processing payment...");
    
    // Create order details first (before clearing cart)
    const orderData = {
      paymentMethod: "Card",
      subtotal: subtotal,
      deliveryCharge: deliveryCharge,
      tax: tax,
      totalAmount: total,
      cardDetails: {
        cardHolderName: cardDetails.cardHolderName,
        cardNumber: "****-****-****-" + cardDetails.cardNumber.slice(-4),
        expiryDate: cardDetails.expiryDate
      }
    };

    // ✅ Show thank you card first
    const tempOrderDetails = {
      id: Date.now(),
      orderDate: new Date().toISOString(),
      items: [...cart], // Copy cart items
      ...orderData
    };
    
    setOrderDetails(tempOrderDetails);
    setShowThankYou(true);
    
    console.log("Thank you card shown, cart will be cleared when popup closes");
  };

  // ✅ Updated close handler that clears cart AFTER thank you card closes
  const closeThankYou = () => {
    console.log("Closing thank you card and clearing cart...");
    
    // Move cart to orders and clear it
    const newOrder = moveCartToOrders(orderDetails);
    
    // Reset states
    setShowThankYou(false);
    setOrderDetails(null);
    setIsProcessingPayment(false);
    
    console.log("Cart cleared, order moved to history");
  };

  const closeValidationPopup = () => {
    setShowValidationPopup(false);
    setValidationMessage('');
  };

  // ✅ Show cart items if we're still processing or cart has items
  if (cart.length === 0 && !isProcessingPayment && !showThankYou) {
    return (
      <div className="payment-page">
        <div className="empty-payment">
          <h2>No items in cart</h2>
          <p>Add some items to your cart before proceeding to payment.</p>
          <Link to="/home" className="back-to-home">Go to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page">

<div className="background-animation">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
        <div className="floating-circle circle-4"></div>
        <div className="floating-square square-1"></div>
        <div className="floating-square square-2"></div>
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <div className="payment-container">
        <div className="payment-header">
          <Link to="/cart" className="back-btn">← Back to Cart</Link>
          <h1>Complete Your Payment</h1>
        </div>

        <div className="payment-content">
          <div className="order-review">
            <h2>Order Review</h2>
            {/* ✅ Show orderDetails items if thank you is showing, otherwise show cart */}
            {(showThankYou && orderDetails ? orderDetails.items : cart).map((item) => (
              <div key={item.cartId} className="payment-item">
                <img src={item.image} alt={item.title} />
                <div className="item-info">
                  <h3>{item.title}</h3>
                  <p>Size: {item.size} | Qty: {item.quantity}</p>
                  <p className="item-price">₹{item.price * item.quantity}</p>
                </div>
              </div>
            ))}
            
            <div className="payment-summary">
              <div className="summary-line">
                <span>Subtotal:</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="summary-line">
                <span>Delivery:</span>
                <span>{deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}</span>
              </div>
              <div className="summary-line">
                <span>Tax:</span>
                <span>₹{tax}</span>
              </div>
              <div className="summary-line total">
                <span>Total:</span>
                <span>₹{total}</span>
              </div>
            </div>
          </div>

          <div className="payment-form">
            <h2>Payment Details</h2>
            <div className="form-group">
              <label>Card Number</label>
              <input 
                type="text" 
                name="cardNumber"
                value={cardDetails.cardNumber}
                onChange={handleInputChange}
                placeholder="1234567890123456"
                maxLength="16"
                disabled={isProcessingPayment} // ✅ Disable during processing
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Expiry Date</label>
                <input 
                  type="text" 
                  name="expiryDate"
                  value={cardDetails.expiryDate}
                  onChange={handleInputChange}
                  placeholder="MM/YY"
                  maxLength="5"
                  disabled={isProcessingPayment}
                />
              </div>
              <div className="form-group">
                <label>CVV</label>
                <input 
                  type="text" 
                  name="cvv"
                  value={cardDetails.cvv}
                  onChange={handleInputChange}
                  placeholder="123"
                  maxLength="3"
                  disabled={isProcessingPayment}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Cardholder Name</label>
              <input 
                type="text" 
                name="cardHolderName"
                value={cardDetails.cardHolderName}
                onChange={handleInputChange}
                placeholder="John Doe"
                disabled={isProcessingPayment}
              />
            </div>
            
            <button 
              className="pay-now-btn" 
              onClick={handlePayment}
              disabled={isProcessingPayment} // ✅ Disable during processing
            >
              {isProcessingPayment ? 'Processing...' : `Pay ₹${total} Now`}
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Thank You Card */}
      <ThankYouCard
        isVisible={showThankYou}
        onClose={closeThankYou}
        orderDetails={orderDetails}
      />

      {/* ✅ Custom Validation Popup */}
      <ValidationPopup
        isVisible={showValidationPopup}
        message={validationMessage}
        onClose={closeValidationPopup}
      />
    </div>
  );
}

export default PaymentPage;

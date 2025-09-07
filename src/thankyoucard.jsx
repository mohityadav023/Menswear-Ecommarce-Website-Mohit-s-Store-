import React from 'react';
import { useNavigate } from 'react-router-dom';
import './css/thankyoucard.css';

function ThankYouCard({ isVisible, onClose, orderDetails }) {
  const navigate = useNavigate();

  if (!isVisible) return null;

  const handleViewOrders = () => {
    onClose();
    navigate('/orders');
  };

  const handleContinueShopping = () => {
    onClose();
    navigate('/home');
  };

  // ✅ Handle click outside to close
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="thank-you-overlay" onClick={handleOverlayClick}> {/* ✅ Add click handler */}
      <div className="thank-you-card">
        {/* ✅ Add close button */}
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="success-icon">
          <div className="checkmark">
            <div className="checkmark_stem"></div>
            <div className="checkmark_kick"></div>
          </div>
        </div>
        
        <h2 className="thank-you-title">Payment Successful! 🎉</h2>
        <p className="thank-you-message">
          Thank you for your purchase! Your order has been confirmed and is being processed.
        </p>
        
        {orderDetails && (
          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="order-info">
              <p><strong>Order ID:</strong> #{orderDetails.id}</p>
              <p><strong>Total Amount:</strong> ₹{orderDetails.totalAmount}</p>
              <p><strong>Items:</strong> {orderDetails.items?.length} products</p>
              <p><strong>Payment Method:</strong> {orderDetails.paymentMethod}</p>
            </div>
          </div>
        )}
        
        <div className="thank-you-actions">
          <button 
            className="view-orders-btn"
            onClick={handleViewOrders}
          >
            🛍️ See Your Orders
          </button>
          <button 
            className="continue-shopping-btn"
            onClick={handleContinueShopping}
          >
            🏠 Continue Shopping
          </button>
        </div>
        
        <div className="thank-you-footer">
          <p>You will receive an email confirmation shortly.</p>
        </div>
      </div>
    </div>
  );
}

export default ThankYouCard;

// Create new file: ValidationPopup.jsx
import React from 'react';
import './css/ValidationPopup.css';

function ValidationPopup({ isVisible, message, onClose }) {
  if (!isVisible) return null;

  return (
    <div className="validation-overlay">
      <div className="validation-popup">
        <div className="error-icon">
          <div className="error-circle">
            <span className="error-x">×</span>
          </div>
        </div>
        
        <h3 className="validation-title">Invalid Details</h3>
        <p className="validation-message">{message}</p>
        
        <button 
          className="validation-ok-btn"
          onClick={onClose}
        >
          OK, Got it!
        </button>
      </div>
    </div>
  );
}

export default ValidationPopup;

// Create new file: OrdersPage.jsx
import React, { useContext } from 'react';
import { CartContext } from './CartContext';
import { Link } from 'react-router-dom';
import './css/OrdersPage.css';

function OrdersPage() {
  const { orders } = useContext(CartContext);

  if (orders.length === 0) {
    return (
      <div className="orders-page">
        <div className="orders-container">
          <div className="no-orders">
            <div className="empty-icon">📦</div>
            <h2>No Orders Yet</h2>
            <p>You haven't placed any orders yet. Start shopping to see your orders here!</p>
            <Link to="/home" className="start-shopping-btn">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-container">
        <div className="orders-header">
          <h1>My Orders</h1>
          <p>Track and manage your orders</p>
        </div>
        
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <h3>Order #{order.id}</h3>
                  <span className="order-date">
                    {new Date(order.orderDate).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <div className="order-status">
                  <span className={`status-badge ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>
              </div>
              
              <div className="order-summary">
                <div className="summary-item">
                  <span>Total Amount:</span>
                  <strong>₹{order.totalAmount}</strong>
                </div>
                <div className="summary-item">
                  <span>Payment Method:</span>
                  <span>{order.paymentMethod}</span>
                </div>
                <div className="summary-item">
                  <span>Items Count:</span>
                  <span>{order.items.length} products</span>
                </div>
              </div>
              
              <div className="order-items">
                <h4>Items Ordered:</h4>
                <div className="items-grid">
                  {order.items.map(item => (
                    <div key={item.cartId} className="order-item">
                      <img src={item.image} alt={item.title} />
                      <div className="item-details">
                        <h5>{item.title}</h5>
                        <p className="item-brand">{item.brand}</p>
                        <p className="item-specs">Size: {item.size} | Qty: {item.quantity}</p>
                        <p className="item-price">₹{item.price} each</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OrdersPage;

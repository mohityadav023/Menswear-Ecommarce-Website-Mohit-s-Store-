import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "./CartContext";
import "./css/home.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const { addToCart } = useContext(CartContext); // ✅ Fixed: addToCart (not addcart)
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // ✅ Added navigate for programmatic navigation

  useEffect(() => {
    fetch("https://mocki.io/v1/d7db7646-0f83-498e-8af0-2adbd669aa1c")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  // ✅ Handle add to cart and redirect
  const handleAddToCart = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item, "M", 1); // Default size M, quantity 1
    // Redirect to product page after adding to cart
    navigate(`/product/${item.id}`); // ✅ Fixed route path
  };

  // ✅ Handle card click for navigation
  const handleCardClick = (itemId) => {
    navigate(`/product/${itemId}`); // ✅ Fixed route path
  };

  return (
    <div className="home">
      {/* Animated Background Elements */}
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

      <div className="imageslider"></div>
      
      <div className="section-header">
        <h1 className="title">
          <span className="title-main">New Arrivals</span>          
        </h1>
        <p className="subtitle">Discover our latest premium collection</p>
      </div>

      <div className="products-section">
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading premium collection...</p>
          </div>
        ) : (
          <div className="card-container">
            {products.map((item, index) => (
              <div 
                key={item.id}
                className="card" 
                style={{ 
                  '--delay': `${index * 0.1}s`,
                  '--random': Math.random(),
                  cursor: 'pointer' // ✅ Added pointer cursor
                }}
                onClick={() => handleCardClick(item.id)} // ✅ Card click handler
              >
                <div className="card-image-container">
                  <img src={item.image} alt={item.title} className="card-img" />
                  <div className="card-overlay">
                    <div className="quick-view-btn">Quick View</div>
                  </div>                    
                </div>
                
                <div className="card-body">
                  <div className="brand-name">{item.brand}</div>
                  <h3 className="product-title">{item.title}</h3>
                  <p className="description">{item.description}</p>
                  
                  <div className="card-footer">
                    <div className="price-section">
                      <span className="price">₹{item.price}</span>
                      <span className="price-original">₹{Math.floor(item.price * 1.3)}</span>
                    </div>
                    
                    <div className="rating-section">
                      <div className="stars">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`star ${i < Math.floor(item.rating) ? 'filled' : ''}`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="rating-value">({item.rating})</span>
                    </div>
                  </div>

                  <button 
                    className="add-to-cart-btn"
                    onClick={(e) => handleAddToCart(e, item)} // ✅ Fixed function call
                  >
                    <span className="btn-text">Add to Cart</span>                      
                  </button> 
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;

import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "./CartContext";
import "./css/productpage.css";

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [loading, setLoading] = useState(true); // ✅ Add loading state

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    console.log("ProductPage useEffect triggered with id:", id); // ✅ Debug log
    
    // ✅ Reset states on ID change
    setProduct(null);
    setLoading(true);
    setSelectedSize("");
    
    // ✅ Try both API endpoints
    const apiEndpoints = [
      "https://mocki.io/v1/f2a91fda-1a54-48d9-a643-7652f02f4094", // Category API
      "https://mocki.io/v1/d7db7646-0f83-498e-8af0-2adbd669aa1c"   // Home API
    ];

    const fetchProductData = async () => {
      for (const apiUrl of apiEndpoints) {
        try {
          console.log("Trying API:", apiUrl); // ✅ Debug log
          const response = await fetch(apiUrl);
          const data = await response.json();
          
          console.log("API Response:", data); // ✅ Debug log
          
          // ✅ Try multiple comparison methods
          const selectedProduct = data.find((item) => {
            const itemId = String(item.id);
            const paramId = String(id);
            console.log("Comparing:", itemId, "with", paramId); // ✅ Debug log
            return itemId === paramId;
          });

          if (selectedProduct) {
            console.log("Product found:", selectedProduct); // ✅ Debug log
            setProduct(selectedProduct);
            setLoading(false);
            return; // Found product, exit loop
          }
        } catch (err) {
          console.error(`Error fetching from ${apiUrl}:`, err);
        }
      }
      
      // If no product found in any API
      console.log("Product not found in any API"); // ✅ Debug log
      setProduct(null);
      setLoading(false);
    };

    fetchProductData();
  }, [id]); // ✅ Dependency on id

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size before adding to cart");
      return;
    }

    setIsAddingToCart(true);
    addToCart(product, selectedSize, 1);

    setTimeout(() => {
      setIsAddingToCart(false);
    }, 1500);
  };

  // ✅ Loading state
  if (loading) {
    return (
      <div className="product-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading product...</p>
        </div>
      </div>
    );
  }

  // ✅ Product not found state
  if (!product) {
    return (
      <div className="product-page">
        <div className="error-container">
          <h2>Product Not Found</h2>
          <p>The product you're looking for doesn't exist.</p>
          <Link to="/home" className="back-btn">
            <span className="back-icon">←</span>
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="product-page">
      {/* Rest of your existing ProductPage component code remains the same */}
      <div className="background-animation">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
        <div className="floating-square square-1"></div>
        <div className="floating-square square-2"></div>
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
      </div>

      <div className="product-container">
        <Link to="/home" className="back-btn">
          <span className="back-icon">←</span>
          Back to Products
        </Link>

        <div className="product-content">
          <div className="product-image-section">
            <div className="product-badge">Premium</div>
            <div className="image-container">
              <img src={product.image} alt={product.title} className="product-img" />
              <div className="image-overlay">
                <div className="zoom-indicator">🔍 Hover to zoom</div>
              </div>
            </div>
          </div>

          <div className="product-details-section">
            <div className="brand-header">
              <span className="brand-name">{product.brand}</span>
              <div className="rating-section">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="rating-value">({product.rating})</span>
              </div>
            </div>
            <h1 className="product-title">{product.title}</h1>

            <div className="price-section">
              <span className="current-price">₹{product.price}</span>
              <span className="original-price">₹{Math.floor(product.price * 1.3)}</span>
              <span className="discount-badge">25% OFF</span>
            </div>

            <div className="product-specs">
              <div className="spec-item">
                <span className="spec-label">Color:</span>
                <span className="spec-value">{product.color}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Material:</span>
                <span className="spec-value">{product.material}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Delivery:</span>
                <span className="spec-value">{product.deliveryDate}</span>
              </div>
            </div>

            <div className="product-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            <div className="size-selection">
              <h3>Select Size</h3>
              <div className="size-options">
                {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="action-buttons">
              <button 
                className={`add-to-cart-btn ${isAddingToCart ? 'adding' : ''}`}
                onClick={handleAddToCart}
                disabled={isAddingToCart}
              >
                <span className="btn-text">
                  {isAddingToCart ? 'Adding to Cart...' : 'Add to Cart'}
                </span>
                <span className="btn-icon">🛒</span>
              </button>

              <button className="wishlist-btn">
                <span className="wishlist-icon">♡</span>
              </button>
            </div>

            <div className="features-list">
              <div className="feature-item">
                <span className="feature-icon">🚚</span>
                <div className="feature-content">
                  <h4>Free Delivery</h4>
                  <p>On orders above ₹999</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">↩️</span>
                <div className="feature-content">
                  <h4>Easy Returns</h4>
                  <p>30 days return policy</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🔒</span>
                <div className="feature-content">
                  <h4>Secure Payment</h4>
                  <p>100% secure transactions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;

import React, { useContext, useEffect, useMemo, useState } from "react";
import { CartContext } from "./CartContext";
import "./css/categorypage.css"; 
import { useNavigate } from "react-router-dom";

function ProductCategory() {
  const { addToCart } = useContext(CartContext); 
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const navigate = useNavigate();

  const categories = [
    { id: "shirts", name: "Shirts" },
    { id: "jeans", name: "Jeans" },
    { id: "tshirts", name: "T-Shirts" },
    { id: "shoes", name: "Shoes" }    
  ];

  useEffect(() => {
    fetch("https://mocki.io/v1/f2a91fda-1a54-48d9-a643-7652f02f4094")
      .then((res) => res.json())
      .then((data) => {
        console.log("Category data fetched:", data); // ✅ Debug log
        setProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  const inferCategorySlug = (p) => {
    const norm = (s) => (s || "").toLowerCase();
    const c = norm(p.category);
    const t = norm(p.title);
    const d = norm(p.description);
    const text = `${c} ${t} ${d}`;

    const tshirtRe = /\bt[-.\s]?shirt(s)?\b|\bt\s?shirt(s)?\b|\btshirt(s)?\b|\btee(s)?\b/i;
    if (tshirtRe.test(text)) return "tshirts";
    if (/\bshirt(s)?\b/i.test(text)) return "shirts";
    if (/\bjeans?\b/i.test(text) || /\bdenim(s)?\b/i.test(text)) return "jeans";
    if (/\b(trouser(s)?|chino(s)?|pant(s)?)\b/i.test(text)) return "trousers";
    if (/\b(shoe(s)?|sneaker(s)?|loafer(s)?|boot(s)?)\b/i.test(text)) return "shoes";

    return null;
  };

  const groupedProducts = useMemo(() => {
    const base = categories.reduce((acc, c) => {
      acc[c.id] = { ...c, products: [] };
      return acc;
    }, {});
    for (const p of products) {
      const slug = inferCategorySlug(p);
      if (slug && base[slug].products.length < 8) base[slug].products.push(p);
    }
    return base;
  }, [products]);

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId !== "all") {
      const el = document.getElementById(`category-${categoryId}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // ✅ Handle add to cart and redirect
  const handleAddToCart = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Adding item to cart:", item); // ✅ Debug log
    addToCart(item, "M", 1);
    navigate(`/product/${item.id}`);
  };

  // ✅ Handle card click for navigation  
  const handleCardClick = (itemId) => {
    console.log("Navigating to product:", itemId, typeof itemId); // ✅ Debug log
    navigate(`/product/${itemId}`);
  };

  return (
    <div className="category-page">
      <div className="page-header">
        <h1 className="page-title">Men's Collection</h1>
        <p className="page-subtitle">Discover our premium categories</p>
      </div>

      {/* ✅ Redesigned Category Navigation */}
      <div className="category-navigation">
        <div className="nav-container">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-nav-btn ${selectedCategory === category.id ? "active" : ""}`}
              onClick={() => handleCategorySelect(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading products...</p>
        </div>
      ) : (
        <div className="categories-section">
          {categories.map((cat) => {
            const data = groupedProducts[cat.id];
            if (!data || !data.products.length) return null;

            return (
              <div key={cat.id} id={`category-${cat.id}`} className="category-section">
                <div className="category-header">
                  <h2 className="category-title">
                    {cat.name}
                    <span className="category-count">({data.products.length} items)</span>
                  </h2>
                </div>

                {/* ✅ 4x2 Grid Layout */}
                <div className="products-grid">
                  {data.products.map((item, index) => (
                    <div
                      key={item.id}
                      className="product-card"
                      onClick={() => handleCardClick(item.id)}
                    >
                      <div className="card-image">
                        <img src={item.image} alt={item.title} />
                        <div className="card-overlay">
                          <span className="quick-view">Quick View</span>
                        </div>
                      </div>

                      <div className="card-content">
                        <div className="brand-name">{item.brand}</div>
                        <h3 className="product-title">{item.title}</h3>
                        <p className="product-description">{item.description}</p>

                        <div className="card-footer">
                          <div className="price-section">
                            <span className="current-price">₹{item.price}</span>
                            <span className="original-price">₹{Math.floor(item.price * 1.3)}</span>
                          </div>

                          <div className="rating">
                            <div className="stars">
                              {[...Array(5)].map((_, i) => (
                                <span
                                  key={i}
                                  className={`star ${i < Math.floor(item.rating) ? "filled" : ""}`}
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
                          onClick={(e) => handleAddToCart(e, item)}
                        >
                          ADD TO CART
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ProductCategory;

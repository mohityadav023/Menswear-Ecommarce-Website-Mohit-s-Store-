import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import "./loginpage.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  // Load user and cart from localStorage when page loads
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(cart.length);

    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    if (loggedInUser) setUser(loggedInUser);
  }, []);

  // Handle Email/Password Login
  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      if (email && password) {
        const loggedUser = { email, loginType: "manual" };
        localStorage.setItem("user", JSON.stringify(loggedUser));
        setUser(loggedUser);
        
        // Notify navbar about login
        window.dispatchEvent(new CustomEvent('userAuthChanged'));
        
        setIsLoading(false);
        navigate("/home");
      } else {
        alert("Please enter email and password");
        setIsLoading(false);
      }
    }, 1500);
  };

  // Handle Logout for both manual and Google login
  const handleLogout = () => {
    setIsLoading(true);
    setTimeout(() => {
      localStorage.removeItem("user");
      setUser(null);
      
      // Notify navbar about logout
      window.dispatchEvent(new CustomEvent('userAuthChanged'));
      
      setIsLoading(false);
    }, 800);
  };

  // Handle Google Login Success
  const handleGoogleLogin = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    const googleUser = {
      name: decoded.name,
      email: decoded.email,
      picture: decoded.picture,
      loginType: "google",
    };
    localStorage.setItem("user", JSON.stringify(googleUser));
    setUser(googleUser);
    
    // Notify navbar about login
    window.dispatchEvent(new CustomEvent('userAuthChanged'));
    
    navigate("/home");
  };

  return (
    <div className="login-page">
      {/* Background Animation */}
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

      <div className="login-container">
        <div className="login-card">
          {/* Header */}
          <div className="login-header">
            <div className="brand-logo">
              <span className="logo-text">Mohit's Store</span>
              <span className="logo-emoji"></span>
            </div>
            <h1 className="login-title">{user ? "Welcome Back!" : "Sign In"}</h1>
            <p className="login-subtitle">
              {user ? "Manage your premium collection" : "Access your premium menswear collection"}
            </p>
          </div>

          {/* If user is logged in */}
          {user ? (
            <div className="user-dashboard">
              <div className="user-info">
                <div className="user-avatar">
                  {user.picture ? (
                    <img
                      src={user.picture}
                      alt="profile"
                      style={{ borderRadius: "50%", width: "50px", height: "50px" }}
                    />
                  ) : (
                    <span className="avatar-text">
                      {user.email ? user.email.charAt(0).toUpperCase() : "U"}
                    </span>
                  )}
                </div>
                <div className="user-details">
                  <h3 className="user-name">{user.name || "Welcome back!"}</h3>
                  <p className="user-email">{user.email}</p>
                </div>
              </div>

              <div className="dashboard-stats">
                <div className="stat-card">
                  <div className="stat-icon">🛒</div>
                  <div className="stat-content">
                    <h4 className="stat-number">{cartCount}</h4>
                    <p className="stat-label">Items in Cart</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">⭐</div>
                  <div className="stat-content">
                    <h4 className="stat-number">Premium</h4>
                    <p className="stat-label">Member Status</p>
                  </div>
                </div>
              </div>

              <div className="dashboard-actions">
                <Link to="/home" className="action-btn primary">
                  <span className="btn-text">Continue Shopping</span>
                  <span className="btn-icon">🛍️</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className={`action-btn secondary ${isLoading ? "loading" : ""}`}
                  disabled={isLoading}
                >
                  <span className="btn-text">{isLoading ? "Signing Out..." : "Sign Out"}</span>
                  <span className="btn-icon">🚪</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Manual Login Form */}
              <form onSubmit={handleLogin} className="login-form">
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <div className="input-container">
                    <input
                      type="email"
                      id="email"
                      className="form-input"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="password" className="form-label">Password</label>
                  <div className="input-container">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      className="form-input"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "👁️" : "🙈"}
                    </button>
                  </div>
                </div>

                <div className="form-options">
                  <label className="checkbox-container">
                    <input type="checkbox" />
                    <span className="checkmark"></span>
                    <span className="checkbox-text">Remember me</span>
                  </label>
                  <a href="#" className="forgot-password">Forgot Password?</a>
                </div>

                <button
                  type="submit"
                  className={`login-btn ${isLoading ? "loading" : ""}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="loading-content">
                      <div className="loading-spinner-small"></div>
                      <span>Signing In...</span>
                    </div>
                  ) : (
                    <div className="btn-content">
                      <span>Sign In</span>
                      <span className="btn-arrow">→</span>
                    </div>
                  )}
                </button>

                <div className="form-footer">
                  <p className="signup-text">
                    Don't have an account? <a href="#" className="signup-link">Create Account</a>
                  </p>
                </div>
              </form>

              {/* Google Login */}
              <div className="social-login">
                <div className="divider">
                  <span className="divider-text">Or continue with</span>
                </div>
                <div className="social-buttons">
                  <GoogleLogin
                    onSuccess={handleGoogleLogin}
                    onError={() => console.log("Google Login Failed")}
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

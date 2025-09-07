import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from './CartContext';
import './App.css';

export default function Navbar() {
  const { cart } = useContext(CartContext);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Check for logged-in user on component mount and storage changes
  useEffect(() => {
    const checkUser = () => {
      const loggedInUser = JSON.parse(localStorage.getItem("user"));
      setUser(loggedInUser);
    };

    checkUser(); // Check initially

    // Listen for storage changes (when user logs in/out in other tabs)
    window.addEventListener('storage', checkUser);
    
    // Custom event listener for same-tab login/logout
    window.addEventListener('userAuthChanged', checkUser);

    return () => {
      window.removeEventListener('storage', checkUser);
      window.removeEventListener('userAuthChanged', checkUser);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (linkName) => {
    setActiveLink(linkName);
  };

  // Handle user profile click
  const handleUserClick = () => {
    navigate('/loginpage');
  };

  // Handle logout
  const handleLogout = (e) => {
    e.stopPropagation();
    localStorage.removeItem("user");
    setUser(null);
    window.dispatchEvent(new CustomEvent('userAuthChanged'));
    navigate('/home');
  };

  return (
    <header className={`navheader ${scrolled ? 'scrolled' : ''}`}>
      <div className="leftnavbar">
        <div className="logo-container">
          <Link to="/home" className="logo-text">Mohit's Store</Link>
          <div className="logo-dot"></div>
        </div>
      </div>
      
      <nav className="midnavbar">
        {[
          { name: 'Home', path: '/home' },
          { name: 'Products', path: '/products' },
          { name: 'Orders', path: '/orders' },
          { name: 'Cart', path: '/cart' }
        ].map((item, index) => (
          <div key={item.name} className="nav-item" style={{ '--delay': `${index * 0.1}s` }}>
            <Link 
              to={item.path}
              className={`nav-link ${activeLink === item.name ? 'active' : ''}`}
              onClick={() => handleLinkClick(item.name)}
            >
              {item.name}
              {item.name === 'Cart' && (
                <span style={{
                  marginLeft: '6px',
                  backgroundColor: 'red',
                  color: 'white',
                  borderRadius: '50%',
                  padding: '2px 8px',
                  fontSize: '14px'
                }}>
                  {cart.length}
                </span>
              )}
            </Link>
          </div>
        ))}
        
        {/* Conditional rendering: Show user profile or login */}
        <div className="nav-item" style={{ '--delay': `${4 * 0.1}s` }}>
          {user ? (
            <div className="user-profile-nav" onClick={handleUserClick}>
              {user.picture ? (
                <img 
                  src={user.picture} 
                  alt="Profile" 
                  className="nav-profile-pic"
                />
              ) : (
                <div className="nav-profile-avatar">
                  {user.email ? user.email.charAt(0).toUpperCase() : 'U'}
                </div>
              )}
              {/* Dropdown menu */}
              <div className="profile-dropdown">
                <div className="dropdown-item" onClick={handleUserClick}>
                  Profile
                </div>
                <div className="dropdown-item" onClick={handleLogout}>
                  Logout
                </div>
              </div>
            </div>
          ) : (
            <Link 
              to="/loginpage"
              className={`nav-link ${activeLink === 'Login' ? 'active' : ''}`}
              onClick={() => handleLinkClick('Login')}
            >
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

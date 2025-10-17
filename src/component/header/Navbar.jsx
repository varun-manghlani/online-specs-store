import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faShoppingCart, faSearch, faPhone, faBars } from '@fortawesome/free-solid-svg-icons';
import './Navbar.css';

const Navbar = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  return (
    <header id="header">
      <div className="top-bar">
        <div className="left-section">
          <button className="hamburger-menu" onClick={toggleNav}>
            <FontAwesomeIcon icon={faBars} />
          </button>
          <div className="logo">
            <img src="./images/logo3.jpg" alt="Logo" className="logo-image" />
          </div>
          <div className="contact">
            <FontAwesomeIcon icon={faPhone} className="phone-icon" />
            <span>079871 70637</span>
          </div>
          <div className="mobile-icons">
            <FontAwesomeIcon icon={faSearch} className="mobile-search-icon" onClick={toggleSearch} />
            <Link to="/" className="mobile-cart-icon">
              <FontAwesomeIcon icon={faShoppingCart} />
            </Link>
          </div>
        </div>
        <div className="right-section">
          <Link to="/">Sign In</Link> | <Link to="/create-account">Create an Account</Link>
          <FontAwesomeIcon icon={faHeart} className="icon-heart" />
          <div className="search">
            <input type="text" placeholder="Search here..." />
            <button type="submit">
              <FontAwesomeIcon icon={faSearch} />
            </button>
          </div>
          <Link to="/" className="icon-container">
            <FontAwesomeIcon icon={faShoppingCart} className="icon-black" />
          </Link>
        </div>
      </div>

      {/* Lower Navbar */}
      <div className="lower-nav-bar">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/#product-section">Products</Link></li>
          <li><Link to="/#contact-section">Contact</Link></li>
        </ul>
      </div>

      <nav className={`nav-bar ${isNavOpen ? 'open' : ''}`}>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About us</Link></li>
          <li><Link to="/#product-section">Products</Link></li>
          <li><Link to="/#contact-section">Contact</Link></li>
        </ul>
      </nav>

      {isSearchOpen && (
        <div className="mobile-search">
          <input type="text" placeholder="Search here..." />
          <button type="submit">
            <FontAwesomeIcon icon={faSearch} />
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;













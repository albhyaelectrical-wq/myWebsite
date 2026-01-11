import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img src="/images/albhyalogo.png" alt="Albhya Electricals" className="navbar-logo-img" />
          <div className="navbar-logo-text">
            <h1>Albhya Electricals</h1>
            <span className="logo-subtitle">Pvt Ltd</span>
          </div>
        </Link>
        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <Link to="/" className={`navbar-link ${isActive('/')}`} onClick={closeMenu}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className={`navbar-link ${isActive('/about')}`} onClick={closeMenu}>
              About Us
            </Link>
          </li>
          <li>
            <Link to="/products" className={`navbar-link ${isActive('/products')}`} onClick={closeMenu}>
              Products
            </Link>
          </li>
          <li>
            <Link to="/infrastructure" className={`navbar-link ${isActive('/infrastructure')}`} onClick={closeMenu}>
              Infrastructure
            </Link>
          </li>
          <li>
            <Link to="/certifications" className={`navbar-link ${isActive('/certifications')}`} onClick={closeMenu}>
              Certifications
            </Link>
          </li>
          <li>
            <Link to="/contact" className={`navbar-link ${isActive('/contact')}`} onClick={closeMenu}>
              Contact
            </Link>
          </li>
        </ul>
        <div className={`mobile-menu-toggle ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;


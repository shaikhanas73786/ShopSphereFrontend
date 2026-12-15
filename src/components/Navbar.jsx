import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import "../styles/Navbar.css"

function Navbar() {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();

  const isAdmin = user?.role === 'admin';

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const linkClass = ({ isActive }) => `nav-link ${isActive ? 'active' : ''}`;

  return (
    <nav className="navbar custom-navbar">
      <div className="container navbar-inner">

        
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-icon">S</span>
          <span className="brand-name">
            Shop<span className="brand-accent">Sphere</span>
          </span>
        </Link>

        
        <button
          className="mobile-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-controls="myNavbar"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span className="three-dots">⋮</span>
        </button>

        
        <div
          className={`navbar-collapse ${menuOpen ? 'show' : ''}`}
          id="myNavbar"
        >
          <ul className="nav-menu">

            <li className="nav-item">
              <NavLink to="/" end className={linkClass} onClick={closeMenu}>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/products" className={linkClass} onClick={closeMenu}>
                Products
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className={linkClass} onClick={closeMenu}>
                About Us
              </NavLink>
            </li>

            
            {user && !isAdmin && (
              <>
                <li className="nav-item">
                  <NavLink to="/orders" className={linkClass} onClick={closeMenu}>
                    My Orders
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/account" className={linkClass} onClick={closeMenu}>
                    Account
                  </NavLink>
                </li>
              </>
            )}


            {isAdmin && (
              <li className="nav-item">
                <NavLink to="/admin" className={linkClass} onClick={closeMenu}>
                  Admin Dashboard
                </NavLink>
              </li>
            )}

            
            <li className="nav-item">
              <NavLink to="/cart" className="nav-cart-btn" onClick={closeMenu}>
                🛒 Cart
                <span className="cart-count-badge">{cartCount}</span>
              </NavLink>
            </li>

            
            {!user && (
              <>
                <li className="nav-item">
                  <NavLink to="/login" className={linkClass} onClick={closeMenu}>
                    Login
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/register" className="register-btn" onClick={closeMenu}>
                    Register
                  </NavLink>
                </li>
              </>
            )}

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
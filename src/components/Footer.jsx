import { Link } from 'react-router-dom';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-icon">S</span>
            <span>Shop<span className="footer-accent">Sphere</span></span>
          </Link>
          <p>
            Your one-stop destination for quality products.
            Discover amazing products and enjoy a smooth shopping experience.
          </p>
        </div>

        {/* Shop links */}
        <div className="footer-col">
          <h4>Shop</h4>
          <Link to="/">Home</Link>
          <Link to="/products">All Products</Link>
          <Link to="/cart">Cart</Link>
        </div>

        {/* Account links */}
        <div className="footer-col">
          <h4>Account</h4>
          <Link to="/account">My Profile</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/login">Sign In</Link>
          <Link to="/register">Register</Link>
        </div>

        {/* Social links: href ko apne real social page ke link se badal dena */}
        <div className="footer-col">
          <h4>Follow Us</h4>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://x.com" target="_blank" rel="noreferrer">X (Twitter)</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>

      </div>

      
    </footer>
  );
}

export default Footer;

import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    
    <footer className="footer">
      <div className="container">
    
        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand">
              <span>🛍️</span>
              <span>
                Shop<span className="brand-accent">Sphere</span>
              </span>
            </Link>

            <p className="footer-desc">
              Your one-stop destination for quality products.
              Discover amazing products and enjoy a smooth
              shopping experience with ShopSphere.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="footer-heading">Shop</h4>

            <ul className="footer-links">
              <li>
                <Link to="/products" className="footer-link">
                  All Products
                </Link>
              </li>

              <li>
                <Link to="/products" className="footer-link">
                  Men's Clothing
                </Link>
              </li>

              <li>
                <Link to="/products" className="footer-link">
                  Jewelry
                </Link>
              </li>

              <li>
                <Link to="/products" className="footer-link">
                  Electronics
                </Link>
              </li>
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h4 className="footer-heading">Account</h4>

            <ul className="footer-links">
              <li>
                <Link to="/account" className="footer-link">
                  My Profile
                </Link>
              </li>

              <li>
                <Link to="/myorders" className="footer-link">
                  My Orders
                </Link>
              </li>

              <li>
                <Link to="/cart" className="footer-link">
                  Shopping Cart
                </Link>
              </li>

              <li>
                <Link to="/login" className="footer-link">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="footer-heading">Company</h4>

            <ul className="footer-links">
              <li>
                <a href="/#about" className="footer-link">
                  About Us
                </a>
              </li>

              <li>
                <a href="/#benefits" className="footer-link">
                  Why Choose Us
                </a>
              </li>

              <li>
                <Link to="/products" className="footer-link">
                  Featured Products
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} ShopSphere.
            All rights reserved.
          </p>

          {/* <p>
            Built with React, Express.js and MongoDB
          </p> */}
        </div>

      </div>
    </footer>
  );
}

export default Footer;

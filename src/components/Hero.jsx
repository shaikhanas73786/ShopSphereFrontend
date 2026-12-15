import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "../styles/Hero.css";

const Hero = () => {
  const [products, setProducts] = useState([]);

  const getAllProducts = async () => {
    try {
      const res = await API.get("/product/getall");
      setProducts(res.data.response);
    } catch (error) {
      console.log("'Products fetch failed:", error);
    }
  };
  useEffect(() => {
    getAllProducts();
  }, []);

  const scrollToFeatured = () => {
  const el = document.getElementById('featured');

  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span>✨</span> Next-Generation E-Commerce
            </div>

            <h1 className="hero-title">
              Discover Quality Products Crafted for{" "}
              <span className="highlight">Your Lifestyle</span>
            </h1>

            <p className="hero-subtitle">
              Explore curated collections of top-rated apparel, premium
              electronics, and exquisite jewelry with seamless checkout and
              prompt delivery.
            </p>

            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary btn-lg">
                Shop Now →
              </Link>

              <button
                onClick={scrollToFeatured}
                className="btn btn-secondary btn-lg"
              >
                Explore Products
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card-preview">
              <div className="hero-image-showcase">
                <span role="img" aria-label="Shopping bags">
                  🛍️
                </span>
              </div>

              <div className="hero-floating-tag">
                <span className="delivery-icon">⚡</span>

                <div>
                  <div className="delivery-label">Fast Delivery</div>
                  <div className="delivery-title">Direct to Doorstep</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
    </>
  );
};

export default Hero;

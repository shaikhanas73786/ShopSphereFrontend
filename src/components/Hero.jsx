import { Link } from 'react-router-dom';
import '../styles/Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">

        {/* Left: text aur buttons */}
        <div className="hero-text">
          <span className="hero-badge">✨ Next-Generation E-Commerce</span>

          <h1>
            Discover Quality Products <br />
            Crafted for <span className="hero-accent">Your Lifestyle</span>
          </h1>

          <p>
            Explore curated collections of top-rated apparel, premium electronics,
            and exquisite jewelry with seamless checkout and prompt delivery.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="hero-btn hero-btn-primary">
              Shop Now →
            </Link>

            {/* Anchor link: same page par featured section tak scroll karega */}
            <a href="#featured-products" className="hero-btn hero-btn-outline">
              Explore Products
            </a>
          </div>
        </div>

        {/* Right: image card */}
        <div className="hero-visual">
          <div className="hero-visual-inner">🛍️</div>
          <div className="hero-delivery-card">
            <p>Fast Delivery</p>
            <strong>Direct to Doorstep</strong>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api.js';
import Hero from '../components/Hero.jsx';
import ProductCard from '../components/ProductCard.jsx';
import '../styles/Home.css';

// Features ka simple data
const features = [
  { icon: '🚚', title: 'Reliable Delivery', text: 'Prompt order processing with cash on delivery.' },
  { icon: '🔒', title: 'Secure Shopping', text: 'Encrypted login and protected user sessions.' },
  { icon: '💎', title: 'Curated Quality', text: 'Authentic goods across apparel, jewelry and tech.' },
  { icon: '⭐', title: 'Customer First', text: 'Dedicated order tracking and easy support.' },
];

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Page khulne par products lo
  useEffect(() => {
    API.get('/product/getall')
      .then((res) => setProducts(res.data.response))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  // Home par sirf pehle 4 products
  const featured = products.slice(0, 10);

  return (
    <div>

      {/* 1. Banner */}
      <Hero />

      {/* 2. Features */}
      <section className="home-features">
        <div className="container home-features-grid">
          {features.map((f) => (
            <div className="home-feature" key={f.title}>
              <div className="home-feature-icon">{f.icon}</div>
              <div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured products: Explore Products button yahan scroll karega */}
      <section id="featured-products" className="home-featured">
        <div className="container">

          <div className="home-featured-head">
            <div>
              <h2>Featured Products</h2>
              <p>Hand-picked selections from our catalog</p>
            </div>
            <Link to="/products" className="home-view-all">
              View All Products →
            </Link>
          </div>

          {loading && <p className="home-status">Loading products...</p>}

          {!loading && featured.length === 0 && (
            <p className="home-status">No products available right now.</p>
          )}

          {!loading && featured.length > 0 && (
            <div className="home-products-grid">
              {featured.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

        </div>
      </section>

    </div>
  );
}

export default Home;
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import API from '../services/api.js';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../styles/ProductDetails.css';

function ProductDetails() {
  // URL se product ki id lo, jaise /product/abc123 se "abc123"
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');

  // Page khulne par (ya id badalne par) product lo
  useEffect(() => {
    setLoading(true);
    setError('');

    API.get(`/product/get/${id}`)
      .then((res) => setProduct(res.data.response))
      .catch((err) => {
        setError(err.response?.data?.message || 'Could not load this product.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  // "Add to Cart" click
  const handleAddToCart = async () => {
    // Step 1: login hai ya nahi
    if (!user) {
      navigate('/login');
      return;
    }

    // Step 2: cart mein add karo
    setAdding(true);
    setMessage('');

    try {
      await addToCart(product._id);
      setMessage('Product added to cart.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not add to cart.');
    }

    setAdding(false);
  };

  // Loading
  if (loading) {
    return (
      <div className="pd-page">
        <div className="container">
          <div className="pd-state">Loading product...</div>
        </div>
      </div>
    );
  }

  // Error (jaise product nahi mila)
  if (error || !product) {
    return (
      <div className="pd-page">
        <div className="container">
          <div className="pd-state">
            <p className="pd-error-text">{error || 'Product not found.'}</p>
            <Link to="/products" className="pd-btn pd-btn-outline">
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const outOfStock = product.stock === 0;

  return (
    <div className="pd-page">
      <div className="container">

        <Link to="/products" className="pd-back">
          ← Back to Products
        </Link>

        <div className="pd-card">

          {/* Left: image */}
          <div className="pd-image-wrap">
            {product.image ? (
              <img src={product.image} alt={product.title} className="pd-image" />
            ) : (
              <div className="pd-placeholder">{product.title.charAt(0)}</div>
            )}
          </div>

          {/* Right: details */}
          <div className="pd-info">
            <p className="pd-category">{product.category}</p>
            <h1 className="pd-title">{product.title}</h1>

            {product.brand && <p className="pd-brand">Brand: {product.brand}</p>}

            <p className="pd-rating">★ {Number(product.rating).toFixed(1)}</p>

            <p className="pd-price">${Number(product.price).toFixed(2)}</p>

            <p className={outOfStock ? 'pd-stock pd-stock-out' : 'pd-stock'}>
              {outOfStock ? 'Out of stock' : `In stock (${product.stock} available)`}
            </p>

            <p className="pd-description">{product.description}</p>

            <button
              type="button"
              className="pd-btn pd-btn-primary"
              onClick={handleAddToCart}
              disabled={adding || outOfStock}
            >
              {outOfStock ? 'Out of stock' : adding ? 'Adding...' : '+ Add to Cart'}
            </button>

            {message && <p className="pd-message">{message}</p>}
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import "../styles/ProductCard.css";

function ProductCard({ product }) {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  // Button ko "Adding..." dikhane ke liye
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    // Step 1: login hai ya nahi
    if (!user) {
      navigate("/login");
      return;
    }

    // Step 2: cart mein add karo
    setAdding(true);
    try {
      await addToCart(product._id);
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Could not add to cart. Please try again.",
      );
    }
    setAdding(false);
  };

  return (
    <div className="pc-card">
      {/* Upar ka hissa click karne par details page khulega */}
      <Link to={`/product/${product._id}`} className="pc-link">
        <div className="pc-image-wrap">
          <span className="pc-category">{product.category}</span>

          {product.image ? (
            <img src={product.image} alt={product.title} className="pc-image" />
          ) : (
            <div className="pc-placeholder">{product.title.charAt(0)}</div>
          )}
        </div>

        <div className="pc-title-wrap">
          <h3 className="pc-title">{product.title}</h3>
        </div>
      </Link>

      {/* Neeche: price, rating, cart button */}
      <div className="pc-bottom">
        <div className="pc-info">
          <p className="pc-price">${Number(product.price).toFixed(2)}</p>
          <p className="pc-rating">★ {Number(product.rating).toFixed(1)}</p>
          <p
            className={
              product.stock === 0 ? "pc-stock pc-stock-out" : "pc-stock"
            }
          >
            {product.stock === 0
              ? "Out of stock"
              : `In stock: ${product.stock}`}
          </p>
        </div>

        <button
          type="button"
          className="pc-cart-btn"
          onClick={handleAddToCart}
          disabled={adding}
        >
          {adding ? "Adding..." : "+ Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';

function Cart() {
  const { user } = useAuth();
  const { items, cartCount, updateQuantity, removeFromCart, clearCart } = useCart();

  // Ek action chal raha ho to buttons band rahen
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // Login nahi hai to login page par bhejo
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Jo product delete ho chuka hai, usko list se hata do
  const validItems = items.filter((item) => item.product);

  // Total price: har item ka price x quantity
  const total = validItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  // Backend ko call karne ka helper. Busy on, error dikhao, busy off.
  const runAction = async (action) => {
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
    setBusy(false);
  };

  const increase = (item) => {
    runAction(() => updateQuantity(item.product._id, item.quantity + 1));
  };

  const decrease = (item) => {
    if (item.quantity > 1) {
      runAction(() => updateQuantity(item.product._id, item.quantity - 1));
    }
  };

  const remove = (item) => {
    runAction(() => removeFromCart(item.product._id));
  };

  const clear = () => {
    if (window.confirm('Remove all items from your cart?')) {
      runAction(clearCart);
    }
  };

  // Cart khali hai
  if (validItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <h1 className="cart-title">Shopping Cart</h1>
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <Link to="/products" className="cart-btn cart-btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">

        <div className="cart-header">
          <h1 className="cart-title">Shopping Cart</h1>
          <button className="cart-clear-btn" onClick={clear} disabled={busy}>
            Clear cart
          </button>
        </div>

        {error && <div className="cart-error">{error}</div>}

        <div className="cart-layout">

          {/* Left: items ki list */}
          <div className="cart-items">
            {validItems.map((item) => (
              <div className="cart-item" key={item.product._id}>

                <div className="cart-item-image">
                  {item.product.image ? (
                    <img src={item.product.image} alt={item.product.title} />
                  ) : (
                    <span>{item.product.title.charAt(0)}</span>
                  )}
                </div>

                <div className="cart-item-info">
                  <p className="cart-item-category">{item.product.category}</p>
                  <h3 className="cart-item-title">{item.product.title}</h3>
                  <p className="cart-item-price">${Number(item.product.price).toFixed(2)}</p>
                </div>

                <div className="cart-item-actions">
                  <div className="cart-qty">
                    <button
                      onClick={() => decrease(item)}
                      disabled={busy || item.quantity <= 1}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increase(item)} disabled={busy}>
                      +
                    </button>
                  </div>

                  <button
                    className="cart-remove-btn"
                    onClick={() => remove(item)}
                    disabled={busy}
                  >
                    Remove
                  </button>
                </div>

                <p className="cart-item-subtotal">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>

              </div>
            ))}
          </div>

          {/* Right: order summary */}
          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="cart-summary-row">
              <span>Items</span>
              <span>{cartCount}</span>
            </div>

            <div className="cart-summary-row cart-summary-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <Link to="/checkout" className="cart-btn cart-btn-primary cart-checkout-btn">
              Proceed to Checkout
            </Link>

            <Link to="/products" className="cart-continue-link">
              Continue Shopping
            </Link>
          </aside>

        </div>
      </div>
    </div>
  );
}

export default Cart;
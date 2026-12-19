import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import API from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import '../styles/Checkout.css';

function Checkout() {
  const { user } = useAuth();
  const { items, fetchCart } = useCart();

  // Address form ki values
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');

  // Kaunse items order mein jaayenge. Key = productId, value = true/false.
  // Jo key nahi hai, wo item selected maana jayega.
  const [selected, setSelected] = useState({});

  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);

  // Login nahi hai to login page par bhejo
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Jo product delete ho chuka hai, use hata do
  const validItems = items.filter((item) => item.product);

  // Ek item selected hai ya nahi
  const isSelected = (productId) => selected[productId] !== false;

  // Checkbox par click
  const toggleItem = (productId) => {
    setSelected({ ...selected, [productId]: !isSelected(productId) });
  };

  // Sirf selected items
  const chosenItems = validItems.filter((item) => isSelected(item.product._id));

  // Selected items ka total
  const total = chosenItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  // Place Order button
  const placeOrder = async (e) => {
    e.preventDefault();
    setError('');

    if (chosenItems.length === 0) {
      setError('Please select at least one item.');
      return;
    }

    setPlacing(true);

    try {
      const res = await API.post('/order/create', {
        shippingAddress: { address, city, postalCode, country },
        paymentMethod: 'COD',
        selectedItems: chosenItems.map((item) => ({ productId: item.product._id })),
      });

      // Order ban gaya, ab cart refresh karo (selected items hat chuke honge)
      await fetchCart();
      setPlacedOrder(res.data.response);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place your order. Please try again.');
    }

    setPlacing(false);
  };

  // Order ban chuka hai: success screen
  if (placedOrder) {
    return (
      <div className="ck-page">
        <div className="container">
          <div className="ck-success">
            <div className="ck-success-icon">✓</div>
            <h1>Order placed successfully</h1>
            <p>Order ID: #{placedOrder._id.slice(-6)}</p>
            <p>Total: ${Number(placedOrder.totalAmount).toFixed(2)} (Cash on Delivery)</p>
            <Link to="/products" className="ck-btn ck-btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Cart khali hai
  if (validItems.length === 0) {
    return (
      <div className="ck-page">
        <div className="container">
          <h1 className="ck-title">Checkout</h1>
          <div className="ck-empty">
            <p>Your cart is empty.</p>
            <Link to="/products" className="ck-btn ck-btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ck-page">
      <div className="container">
        <h1 className="ck-title">Checkout</h1>

        {error && <div className="ck-error">{error}</div>}

        <form className="ck-layout" onSubmit={placeOrder}>

          {/* Left: address aur items */}
          <div className="ck-main">

            <section className="ck-card">
              <h2>Shipping Address</h2>

              <div className="ck-grid">
                <div className="ck-field ck-field-full">
                  <label htmlFor="address">Address</label>
                  <input
                    id="address"
                    type="text"
                    placeholder="House no., street, area"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>

                <div className="ck-field">
                  <label htmlFor="city">City</label>
                  <input
                    id="city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </div>

                <div className="ck-field">
                  <label htmlFor="postal">Postal Code</label>
                  <input
                    id="postal"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    required
                  />
                </div>

                <div className="ck-field ck-field-full">
                  <label htmlFor="country">Country</label>
                  <input
                    id="country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                  />
                </div>
              </div>
            </section>

            <section className="ck-card">
              <h2>Items to Order</h2>

              {validItems.map((item) => (
                <label className="ck-item" key={item.product._id}>
                  <input
                    type="checkbox"
                    checked={isSelected(item.product._id)}
                    onChange={() => toggleItem(item.product._id)}
                  />
                  <span className="ck-item-title">{item.product.title}</span>
                  <span className="ck-item-qty">× {item.quantity}</span>
                  <span className="ck-item-price">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </label>
              ))}
            </section>

          </div>

          {/* Right: summary aur place order */}
          <aside className="ck-summary">
            <h2>Order Summary</h2>

            <div className="ck-row">
              <span>Selected items</span>
              <span>{chosenItems.length}</span>
            </div>

            <div className="ck-row">
              <span>Payment</span>
              <span>Cash on Delivery</span>
            </div>

            <div className="ck-row ck-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button type="submit" className="ck-btn ck-btn-primary ck-place-btn" disabled={placing}>
              {placing ? 'Placing order...' : 'Place Order'}
            </button>

            <Link to="/cart" className="ck-back-link">
              Back to Cart
            </Link>
          </aside>

        </form>
      </div>
    </div>
  );
}

export default Checkout;
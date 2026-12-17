import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import API from '../services/api.js';
import { useAuth } from '../context/AuthContext';
import '../styles/Orders.css';

// Date ko "Dec 15, 2026" jaisa dikhao
function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

// "pending" ko "Pending" banao
function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function Orders() {
  const { user } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Backend se user ke orders lo
  const loadOrders = async () => {
    setLoading(true);
    setError('');

    try {
      const res = await API.get('/order/myorders');
      setOrders(res.data.response);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load your orders.');
    }

    setLoading(false);
  };

  // Page khulne par orders lo (user login ho tabhi)
  useEffect(() => {
    if (user) {
      loadOrders();
    }
  }, [user]);

  // Login nahi hai to login page par bhejo
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="orders-page">
      <div className="container">

        <div className="orders-header">
          <h1>My Orders</h1>
          {!loading && !error && <p>{orders.length} order(s)</p>}
        </div>

        {/* Loading */}
        {loading && <div className="orders-state">Loading your orders...</div>}

        {/* Error */}
        {error && (
          <div className="orders-state">
            <p className="orders-error">{error}</p>
            <button className="orders-btn" onClick={loadOrders}>
              Try again
            </button>
          </div>
        )}

        {/* Koi order nahi */}
        {!loading && !error && orders.length === 0 && (
          <div className="orders-state">
            <p>You have not placed any orders yet.</p>
            <Link to="/products" className="orders-btn">
              Start Shopping
            </Link>
          </div>
        )}

        {/* Orders ki list */}
        {!loading && !error && orders.length > 0 && (
          <div className="orders-list">
            {orders.map((order) => (
              <div className="orders-card" key={order._id}>

                {/* Top: order id, date, status */}
                <div className="orders-card-top">
                  <div>
                    <p className="orders-id">Order #{order._id.slice(-6).toUpperCase()}</p>
                    <p className="orders-date">Placed on {formatDate(order.createdAt)}</p>
                  </div>
                  <span className={`orders-status orders-status-${order.status}`}>
                    {capitalize(order.status)}
                  </span>
                </div>

                {/* Items */}
                <div className="orders-items">
                  {order.items.map((item) => (
                    <div className="orders-item" key={item._id}>
                      <span className="orders-item-title">{item.title}</span>
                      <span className="orders-item-qty">× {item.quantity}</span>
                      <span className="orders-item-price">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom: address, payment, total */}
                <div className="orders-card-bottom">
                  <div className="orders-address">
                    <p>{order.shippingAddress.address}</p>
                    <p>
                      {order.shippingAddress.city}, {order.shippingAddress.postalCode},{' '}
                      {order.shippingAddress.country}
                    </p>
                    <p>Payment: {order.paymentMethod}</p>
                  </div>

                  <div className="orders-total">
                    <span>Total</span>
                    <strong>${Number(order.totalAmount).toFixed(2)}</strong>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Orders;
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from "../../services/api.js";
import { useAuth } from '../../context/AuthContext';
import '../../styles/Admin.css'

// Order status ki list, dropdown mein dikhane ke liye
const STATUS_OPTIONS = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

// Order ka total amount nikalne ka helper. Field ka naam alag ho to yahan add karo.
function getOrderTotal(order) {
  return Number(order.totalAmount ?? order.total ?? 0);
}


// Customer ka naam nikalne ka helper
function getCustomerName(order) {
  return order.user?.name ?? order.user?.email ?? '—';
}

// Date ko readable format mein dikhao
function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [product,setProducts] = useState("");

  // Page khulte hi users aur orders dono ek saath load karo
  useEffect(() => {
    const loadData = async () => {
      try {
        const [usersRes, ordersRes] = await Promise.all([
          API.get('/admin/users'),
          API.get('/admin/orders'),
        ]);
        const product = await API.get("/product/getall");
        setProducts(product.data.response);
      
        setUsers(usersRes.data.response || []);

        // Latest order upar dikhe, isliye createdAt se sort karo
        const sorted = (ordersRes.data.response || []).slice().sort((a, b) => {
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        });
        setOrders(sorted);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            'Internal Server Error'
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Order ka status change karo
  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const res = await API.put(`/admin/order/status/${orderId}`, { status: newStatus });
      const updated = res.data.response;

      // Local list mein bhi same order ka status badlo, page reload ki zaroorat nahi
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: updated.status } : o))
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update order status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleLogout = () => {
    
    logout();
    navigate('/');  
  };

  // Stats calculate karo
  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + getOrderTotal(o), 0);

  const recentOrders = orders.slice(0, 5);

  const stats = [
    { label: 'Total Products', value: product.length, icon: '📦' },
    { label: 'Total Orders', value: orders.length, icon: '🧾' },
    { label: 'Registered Users', value: users.length, icon: '👥' },
    { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString('en-IN')}`, icon: '💰' },
  ];
  

  return (
    <div className="admin-page">
      <div className="container">

        {/* Header */}
        <div className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome back, {user?.name}</p>
          </div>

          <div className="admin-header-actions">
            <Link to="/admin/products" className="admin-btn admin-btn-outline">
              Manage Products
            </Link>
            <Link to="/admin/products/new" className="admin-btn admin-btn-primary">
              Add Product
            </Link>
          </div>
        </div>

        {error && <div className="admin-error">{error}</div>}

        {loading ? (
          <div className="admin-empty">Loading dashboard...</div>
        ) : (
          <>
            {/* Stats */}
            <div className="admin-stats">
              {stats.map((item) => (
                <div className="admin-stat-card" key={item.label}>
                  <div className="admin-stat-icon">{item.icon}</div>
                  <div>
                    <p className="admin-stat-label">{item.label}</p>
                    <h2 className="admin-stat-value">{item.value}</h2>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent orders */}
            <section className="admin-card">
              <h2>Recent Customer Orders</h2>

              {recentOrders.length === 0 ? (
                <div className="admin-empty">No orders yet.</div>
              ) : (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order._id}>
                          <td className="admin-order-id">#{order._id.slice(-6)}</td>
                          <td>{getCustomerName(order)}</td>
                          <td>{formatDate(order.createdAt)}</td>
                          <td>${getOrderTotal(order).toLocaleString('en-IN')}</td>
                          <td>
                            <select
                              className={`admin-status admin-status-${order.status}`}
                              value={order.status}
                              disabled={updatingId === order._id}
                              onChange={(e) => handleStatusChange(order._id, e.target.value)}
                            >
                              {STATUS_OPTIONS.map((s) => (
                                <option key={s} value={s}>
                                  {s.charAt(0).toUpperCase() + s.slice(1)}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}

        {/* Logout: dashboard ke bottom mein */}
        <div className="admin-bottom">
          <button className="admin-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../services/api.js';
import '../../styles/AdminProducts.css';

function ManageProducts() {
  // Products ki list
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Kaunsa product abhi delete ho raha hai
  const [deletingId, setDeletingId] = useState(null);

  // Backend se saare products lo
  const loadProducts = async () => {
    setLoading(true);
    setError('');

    try {
      const res = await API.get('/product/getall');
      setProducts(res.data.response);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load products.');
    }

    setLoading(false);
  };

  // Page khulne par ek baar list lo
  useEffect(() => {
    loadProducts();
  }, []);

  // Product delete karo
  const handleDelete = async (product) => {
    const sure = window.confirm(`Delete "${product.title}"? This cannot be undone.`);
    if (!sure) return;

    setDeletingId(product._id);

    try {
      await API.delete(`/product/delete/${product._id}`);
      // Backend se delete hone ke baad list se bhi hatao, page reload ki zaroorat nahi
      setProducts((prev) => prev.filter((p) => p._id !== product._id));
    } catch (err) {
      alert(err.response?.data?.message || 'Could not delete this product.');
    }

    setDeletingId(null);
  };

  return (
    <div className="ap-page">
      <div className="container">

        {/* Header */}
        <div className="ap-header">
          <div>
            <h1>Manage Products</h1>
            <p>{products.length} products in total</p>
          </div>

          <div className="ap-header-actions">
            <Link to="/admin" className="ap-btn ap-btn-outline">
              Back to Dashboard
            </Link>
            <Link to="/admin/products/new" className="ap-btn ap-btn-primary">
              + Add Product
            </Link>
          </div>
        </div>

        {/* Loading */}
        {loading && <div className="ap-state">Loading products...</div>}

        {/* Error */}
        {error && (
          <div className="ap-state">
            <p className="ap-error-text">{error}</p>
            <button className="ap-btn ap-btn-primary" onClick={loadProducts}>
              Try again
            </button>
          </div>
        )}

        {/* Koi product nahi */}
        {!loading && !error && products.length === 0 && (
          <div className="ap-state">
            <p>No products yet.</p>
            <Link to="/admin/products/new" className="ap-btn ap-btn-primary">
              Add your first product
            </Link>
          </div>
        )}

        {/* Products ki table */}
        {!loading && !error && products.length > 0 && (
          <div className="ap-card ap-table-wrap">
            <table className="ap-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Rating</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className="ap-product-cell">
                        {p.image ? (
                          <img src={p.image} alt={p.title} className="ap-thumb" />
                        ) : (
                          <div className="ap-thumb ap-thumb-empty">{p.title.charAt(0)}</div>
                        )}
                        <span>{p.title}</span>
                      </div>
                    </td>

                    <td>{p.category}</td>
                    <td>${Number(p.price).toFixed(2)}</td>

                    <td className={p.stock === 0 ? 'ap-stock-zero' : ''}>
                      {p.stock === 0 ? 'Out of stock' : p.stock}
                    </td>

                    <td>★ {Number(p.rating).toFixed(1)}</td>
                    <td>
                      <div className="ap-actions">
                        <Link to={`/admin/products/edit/${p._id}`} className="ap-edit-btn">
                          Edit
                        </Link>
                        <button
                          className="ap-delete-btn"
                          onClick={() => handleDelete(p)}
                          disabled={deletingId === p._id}
                        >
                          {deletingId === p._id ? 'Deleting...' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

export default ManageProducts;
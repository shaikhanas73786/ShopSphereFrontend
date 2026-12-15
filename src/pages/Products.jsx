import { useEffect, useState } from 'react';
import API from '../services/api.js';
import ProductCard from '../components/ProductCard.jsx';
import '../styles/Products.css';

function Products() {
  // Backend se aaye products
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // User ke filter
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  // Backend se products lane ka function
  const loadProducts = async () => {
    setLoading(true);
    setError('');

    try {
      const res = await API.get('/product/getall');
      setProducts(res.data.response);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || 'Could not load products.');
      } else {
        setError('Unable to connect to the server. Is the backend running?');
      }
    }

    setLoading(false);
  };

  // Page khulne par ek baar products lao
  useEffect(() => {
    loadProducts();
  }, []);

  // Category buttons: 'All' + products mein jitni alag categories hain
  const categories = ['All'];
  for (const p of products) {
    if (!categories.includes(p.category)) {
      categories.push(p.category);
    }
  }

  // Step 1: category ke hisaab se filter
  let list = products.filter((p) => category === 'All' || p.category === category);

  // Step 2: search text ke hisaab se filter (title ya brand mein)
  const term = search.toLowerCase().trim();
  if (term) {
    list = list.filter((p) => {
      const title = p.title.toLowerCase();
      const brand = (p.brand || '').toLowerCase();
      return title.includes(term) || brand.includes(term);
    });
  }

  // Step 3: sort karo
  if (sortBy === 'price-low') {
    list.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    list.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="products-page">
      <div className="container">

        <header className="products-header">
          <h1>All Products</h1>
          {!loading && !error && (
            <p>Showing {products.length} available in our catalog</p>
          )}
        </header>

        {/* Loading */}
        {loading && (
          <div className="products-state">
            <p>Loading products...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="products-state">
            <p className="products-error">{error}</p>
            <button className="products-retry-btn" onClick={loadProducts}>
              Try again
            </button>
          </div>
        )}

        {/* Data aane ke baad */}
        {!loading && !error && (
          <>
            {/* Search aur sort */}
            <div className="products-toolbar">
              <div className="products-search">
                <span className="products-search-icon">🔍</span>
                <input
                  type="search"
                  placeholder="Search by title or brand..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="products-sort">
                <label htmlFor="sort">Sort By:</label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="default">Featured / Default</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Category buttons */}
            <div className="products-categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`products-chip ${category === cat ? 'is-active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Products ki grid, ya "nahi mila" message */}
            {list.length === 0 ? (
              <div className="products-state">
                <p>No products found.</p>
              </div>
            ) : (
              <div className="products-grid">
                {list.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}

export default Products;
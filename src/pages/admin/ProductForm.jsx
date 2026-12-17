import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../../services/api.js";
import "../../styles/AdminProducts.css";

// Form ki shuruaati values (khali)
const emptyForm = {
  title: "",
  description: "",
  price: "",
  category: "",
  image: "",
  stock: "",
  brand: "",
};

function getErrorMessage(err) {
  if (err.response) {
    return err.response.data?.message || "Something went wrong.";
  }
  return "Unable to connect to the server. Is the backend running?";
}

function ProductForm() {
  // URL mein id hai to edit mode, nahi to add mode
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Edit mode: product ka data lekar form bhar do
  useEffect(() => {
    if (!isEdit) return;

    API.get(`/product/get/${id}`)
      .then((res) => {
        const p = res.data.response;
        setForm({
          title: p.title || "",
          description: p.description || "",
          price: p.price ?? "",
          category: p.category || "",
          image: p.image || "",
          stock: p.stock ?? "",
          rating: p.rating || "",
          brand: p.brand || "",
        });
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  // Kisi bhi input mein type karne par us field ki value badlo
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Save button: add ya update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (Number(form.price) < 0 || Number(form.stock) < 0) {
      setError("Price and stock cannot be negative.");
      return;
    }

    // Backend ko jo chahiye, wahi bhejo
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category.trim(),
      image: form.image.trim(),
      stock: Number(form.stock),
      rating: Number(form.rating),
      brand: form.brand.trim(),
    };

    setSaving(true);

    try {
      if (isEdit) {
        await API.put(`/product/update/${id}`, payload);
      } else {
        await API.post("/product/create", payload);
      }
      navigate("/admin/products");
    } catch (err) {
      setError(getErrorMessage(err));
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="ap-page">
        <div className="container">
          <div className="ap-state">Loading product...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="ap-page">
      <div className="container">
        <div className="ap-header">
          <div>
            <h1>{isEdit ? "Edit Product" : "Add Product"}</h1>
            <p>Fields with * are required</p>
          </div>
          <Link to="/admin/products" className="ap-btn ap-btn-outline">
            Back to Products
          </Link>
        </div>

        {error && <div className="ap-error">{error}</div>}

        <form className="ap-card ap-form" onSubmit={handleSubmit}>
          <div className="ap-field ap-field-full">
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="ap-field ap-field-full">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="ap-field">
            <label htmlFor="price">Price (USD) *</label>
            <input
              id="price"
              name="price"
              type="number"
              step="0.01"
              min="0"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="ap-field">
            <label htmlFor="stock">Stock *</label>
            <input
              id="stock"
              name="stock"
              type="number"
              min="0"
              value={form.stock}
              onChange={handleChange}
              required
            />
          </div>
          <div className="ap-field">
            <label htmlFor="stock">Rating</label>
            <input
              id="rating"
              name="rating"
              type="number"
              step="0.1"
              min="0"
              max="5"
              value={form.rating}
              onChange={handleChange}
            />
          </div>

          <div className="ap-field">
            <label htmlFor="category">Category *</label>
            <input
              id="category"
              name="category"
              type="text"
              placeholder="e.g. electronics"
              value={form.category}
              onChange={handleChange}
              required
            />
          </div>

          <div className="ap-field">
            <label htmlFor="brand">Brand</label>
            <input
              id="brand"
              name="brand"
              type="text"
              value={form.brand}
              onChange={handleChange}
            />
          </div>

          <div className="ap-field ap-field-full">
            <label htmlFor="image">Image URL</label>
            <input
              id="image"
              name="image"
              type="url"
              placeholder="https://..."
              value={form.image}
              onChange={handleChange}
            />
          </div>

          <div className="ap-form-actions ap-field-full">
            <Link to="/admin/products" className="ap-btn ap-btn-outline">
              Cancel
            </Link>
            <button
              type="submit"
              className="ap-btn ap-btn-primary"
              disabled={saving}
            >
              {saving ? "Saving..." : isEdit ? "Save Changes" : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductForm;

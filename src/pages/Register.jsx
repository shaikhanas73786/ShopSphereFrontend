import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api.js";
import { useAuth } from "../context/AuthContext";
import "../styles/Login.css";

function getErrorMessage(err, fallback) {
  if (err.response) {
    return err.response.data?.message || fallback;
  }
  return "Unable to connect to the server. Please check if the backend is running.";
}

function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();

  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    
    const phoneDigits = phone.replace(/\D/g, "");
    if (phone && phoneDigits.length < 10) {
      setError("Phone number must be at least 10 digits.");
      return;
    }

    setLoading(true);

   
    try {
      await API.post("/user/createaccount", { name, email, phone, password });
    } catch (err) {
      setError(getErrorMessage(err, "Could not create your account. Please try again."));
      setLoading(false);
      return; // yahin ruk jao, login mat karo
    }

    
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(
        "Your account was created, but we could not log you in. Please sign in from the Login page."
      );
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">🛍️</div>

        <h1 className="login-title">Create Account</h1>
        <p className="login-subtitle">Join ShopSphere to start shopping today</p>

        {error && <div className="login-error">{error}</div>}

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="password">Password *</label>
            <div className="login-input-wrap">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="login-eye"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <div className="login-field">
            <label htmlFor="phone">Phone Number (optional)</label>
            <input
              id="phone"
              type="number"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <hr className="login-divider" />

        <p className="login-footer">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
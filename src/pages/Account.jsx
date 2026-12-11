import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import API from '../services/api.js';
import { useAuth } from '../context/AuthContext';
import '../styles/Account.css';

// Backend ka user object frontend format mein badalta hai (_id ko id banata hai)
function toUser(data) {

  return {
    id: data._id,
    name: data.name,
    email: data.email,
    phone: data.phone || '',
    role: data.role,
  };
}

// Backend ka error message, ya connection error
function getErrorMessage(err, fallback) {
  if (err.response) {
    return err.response.data?.message || fallback;
  }
  return 'Unable to connect to the server. Please check if the backend is running.';
}

function Account() {
  const { user, logout, updateUserInfo } = useAuth();
  const navigate = useNavigate();

  // Edit form
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [newPassword, setNewPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editMsg, setEditMsg] = useState({ type: '', text: '' });

  // Delete form
  const [delEmail, setDelEmail] = useState('');
  const [delPassword, setDelPassword] = useState('');
  const [showDelPassword, setShowDelPassword] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [delMsg, setDelMsg] = useState('');

  // Page khulte hi backend se latest profile lo
  useEffect(() => {
    if (!user) return;

    API.get('/user/profile')
      .then((res) => {
        const fresh = toUser(res.data.response);
        updateUserInfo(fresh);
        setName(fresh.name);
        setPhone(fresh.phone);
      })
      .catch(() => {
        //if failed to update user data it show old user data
      });
  }, []);

  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const isAdmin = user.role === 'admin';

  const handleLogout = () => {
    navigate('/');
    logout();
  };

  // Profile update: pehle current password verify, phir update
  const handleUpdate = async (e) => {
    e.preventDefault();
    setEditMsg({ type: '', text: '' });

    const trimmedName = name.trim();
    const phoneDigits = phone.replace(/\D/g, '');

    if (!trimmedName) {
      setEditMsg({ type: 'error', text: 'Full name cannot be empty.' });
      return;
    }
    if (phone && phoneDigits.length < 10) {
      setEditMsg({ type: 'error', text: 'Phone number must be at least 10 digits.' });
      return;
    }
    if (newPassword && newPassword.length < 6) {
      setEditMsg({ type: 'error', text: 'New password must be at least 6 characters.' });
      return;
    }
    if (!currentPassword) {
      setEditMsg({ type: 'error', text: 'Enter your current password to save changes.' });
      return;
    }

    setSaving(true);

    // Step 1: current password verify karo
    try {
      await API.post('/user/login', { email: user.email, password: currentPassword });
    } catch (err) {
      setSaving(false);
      setEditMsg({
        type: 'error',
        text:
          err.response?.status === 401
            ? 'Current password is incorrect.'
            : getErrorMessage(err, 'Could not verify your password.'),
      });
      return;
    }

    // Step 2: profile update karo
    try {
      const payload = { name: trimmedName, phone };
      if (newPassword) payload.password = newPassword;

      const res = await API.put('/user/update', payload);
      const updated = toUser(res.data.response);

      updateUserInfo(updated);
      setName(updated.name);
      setPhone(updated.phone);
      setNewPassword('');
      setCurrentPassword('');
      setEditMsg({ type: 'success', text: 'Your profile has been updated.' });
    } catch (err) {
      setEditMsg({ type: 'error', text: getErrorMessage(err, 'Could not update your profile.') });
    } finally {
      setSaving(false);
    }
  };

  // Account delete: email aur password dono se verify hoga
  const handleDelete = async (e) => {
    e.preventDefault();
    setDelMsg('');

    if (!window.confirm('Your account will be permanently deleted. Are you sure?')) {
      return;
    }

    setDeleting(true);
    try {
      await API.post('/user/delete', {
        data: { email: delEmail, password: delPassword },
      });
      navigate('/');
      logout();
    } catch (err) {
      setDelMsg(getErrorMessage(err, 'Could not delete your account.'));
      setDeleting(false);
    }
  };

  return (
    <div className="account-page">
      <div className="container">

        {/* Header */}
        <div className="account-header">
          <div>
            <h1>My Account</h1>
            <p>Manage your profile and account settings</p>
          </div>

          <div className="account-quick-links">
            <Link to="/cart" className="account-quick-btn account-quick-outline">
              <span>🛒</span> Cart
            </Link>
            <Link to="/orders" className="account-quick-btn account-quick-primary">
              <span>📦</span> My Orders
            </Link>
          </div>
        </div>

        <div className="account-grid">

          {/* Left: profile card */}
          <aside className="account-card account-profile">
            <div className="account-avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <h2>{user.name}</h2>
            <span className={`account-role ${isAdmin ? 'is-admin' : ''}`}>
              {isAdmin ? 'Admin' : 'Customer'}
            </span>

            <dl className="account-info">
              <div>
                <dt>Email</dt>
                <dd>{user.email}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{user.phone || 'Not added'}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{user.role}</dd>
              </div>
            </dl>

            <button className="account-logout" onClick={handleLogout}>
              Logout
            </button>
          </aside>

          {/* Right: edit form + delete card ek ke neeche ek */}
          <div className="account-main">

            {/* Edit profile */}
            <section className="account-card">
              <h2>Edit Profile</h2>
              <p className="account-section-desc">
                Update your name, phone number, or password. Enter your current password to save changes.
              </p>

              {editMsg.text && (
                <div className={`account-msg ${editMsg.type}`}>{editMsg.text}</div>
              )}

              <form className="account-form" onSubmit={handleUpdate}>
                <div className="account-field">
                  <label htmlFor="acc-name">Full Name</label>
                  <input
                    id="acc-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="account-field">
                  <label htmlFor="acc-phone">Phone Number</label>
                  <input
                    id="acc-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="account-field account-field-full">
                  <label htmlFor="acc-newpass">New Password</label>
                  <div className="account-input-wrap">
                    <input
                      id="acc-newpass"
                      type={showNewPassword ? 'text' : 'password'}
                      placeholder="Leave blank to keep your current password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="account-eye"
                      onClick={() => setShowNewPassword((prev) => !prev)}
                      aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                    >
                      {showNewPassword ? '🙈' : '👁️'}
                    </button>
                  </div>
                </div>

                <div className="account-verify account-field-full">
                  <label htmlFor="acc-current">Current Password (required to save changes)</label>
                  <div className="account-input-wrap">
                    <input
                      id="acc-current"
                      type={showCurrentPassword ? 'text' : 'password'}
                      placeholder="Enter your current password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="account-eye"
                      onClick={() => setShowCurrentPassword((prev) => !prev)}
                      aria-label={showCurrentPassword ? 'Hide password' : 'Show password'}
                    >
                      {showCurrentPassword ? '🙈' : '👁️'}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="account-save-btn account-field-full"
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </section>

            {/* Delete account */}
            <section className="account-card account-danger">
              <div className="account-danger-head">
                <span className="account-danger-icon">⚠️</span>
                <div>
                  <h2>Delete Account</h2>
                  <p className="account-section-desc">
                    This action cannot be undone. All your data will be permanently removed.
                    To delete your account, enter your email and password.
                  </p>
                </div>
              </div>

              {delMsg && <div className="account-msg error">{delMsg}</div>}

              <form className="account-danger-form" onSubmit={handleDelete}>
                <div className="account-field">
                  <label htmlFor="del-email">Email Address</label>
                  <input
                    id="del-email"
                    type="email"
                    placeholder="Enter Your Email to Conform"
                    value={delEmail}
                    onChange={(e) => setDelEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="account-field">
                  <label htmlFor="del-password">Password</label>
                  <div className="account-input-wrap">
                    <input
                      id="del-password"
                      type={showDelPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={delPassword}
                      onChange={(e) => setDelPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="account-eye"
                      onClick={() => setShowDelPassword((prev) => !prev)}
                      aria-label={showDelPassword ? 'Hide password' : 'Show password'}
                    >
                      {showDelPassword ? '🙈' : '👁️'}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="account-delete-btn account-field-full"
                  disabled={deleting}
                >
                  {deleting ? 'Deleting...' : 'Delete My Account'}
                </button>
              </form>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Account;
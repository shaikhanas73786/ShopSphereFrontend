import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Ye component page ko protect karta hai.
// adminOnly ho to sirf admin ko page dikhega.
function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useAuth();

  // Login nahi hai to login page par bhejo
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Admin page par normal user aaye to home par bhejo
  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
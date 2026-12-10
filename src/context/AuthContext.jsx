import { createContext, useContext, useState, useEffect } from 'react';
import API, { TOKEN_KEY } from '../services/api.js';

const USER_KEY = 'user';

// Context ek shared "box" hai jisme auth ki info rehti hai
const AuthContext = createContext(null);

// Page refresh par localStorage se user wapas lo
function getStoredUser() {
  try {
    const saved = localStorage.getItem(USER_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    // Agar data kharab ho to app crash nahi hona chahiye
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));

  // Page load par check karo ki session abhi bhi valid hai.
  // Agar user MongoDB se delete ho chuka ho ya token expire ho, to logout kar do.
  useEffect(() => {
    if (!token) return;

    API.get('/user/profile')
      .then((res) => {
        const data = res.data.response;

        // Backend profile mein id "_id" naam se bhejta hai, use "id" mein badlo
        const fresh = {
          id: data._id,
          name: data.name,
          email: data.email,
          phone: data.phone || '',
          role: data.role,
        };

        setUser(fresh);
        localStorage.setItem(USER_KEY, JSON.stringify(fresh));
      })
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setToken(null);
        setUser(null);
      });
  }, []);

  // Login: backend se token aur user lo, dono save karo
  const login = async (email, password) => {
    const res = await API.post('/user/login', { email, password });
    const { token: newToken, user: newUser } = res.data.response;

    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);

    return newUser;
  };

  // Logout: token aur user dono hatao
  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  };

  // Profile update ke baad user ka data context aur localStorage mein update karo
  const updateUserInfo = (newUser) => {
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));
    setUser(newUser);
  };

  const value = { user, token, login, logout, updateUserInfo };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Dusre components ye hook use karenge: const { user, login } = useAuth();
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
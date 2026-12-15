import { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api.js';
import { useAuth } from './AuthContext.jsx';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();

  // Cart ke items ka list
  const [items, setItems] = useState([]);

  // Backend se cart lo
  const fetchCart = async () => {
    try {
      const res = await API.get('/cart/get');
      const cart = res.data.response;

      // Agar user ka cart abhi bana nahi hai, to null aata hai
      setItems(cart?.items || []);
    } catch {
      setItems([]);
    }
  };

  // User login hote hi cart lo, logout hote hi cart khali karo
  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setItems([]);
    }
  }, [user]);

  // Product add karo (hamesha 1 quantity)
  const addToCart = async (productId) => {
    await API.post('/cart/add', { productId, quantity: 1 });
    await fetchCart();
  };

  // Ek product cart se hatao
  const removeFromCart = async (productId) => {
    await API.delete('/cart/remove', { data: { productId } });
    await fetchCart();
  };

  // Quantity badlo
  const updateQuantity = async (productId, quantity) => {
    await API.patch('/cart/update', { productId, quantity });
    await fetchCart();
  };

  // Poora cart khali karo
  const clearCart = async () => {
    await API.delete('/cart/clear');
    await fetchCart();
  };

  // Navbar ka count: sab items ki quantity ka total
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    items,
    cartCount,
    fetchCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Components ye hook use karenge: const { cartCount, addToCart } = useCart();
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return context;
}
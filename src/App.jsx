import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

// Pages Improt
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Products from "./pages/Products.jsx";
import Cart from "./pages/Cart.jsx";
import Register from "./pages/Register.jsx";
import Footer from "./components/Footer.jsx";
import Account from "./pages/Account.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products/>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register/>}/>
          <Route path="/cart" element={<Cart />} />
          <Route path="/account" element={<Account />} />
          <Route path="/admin" element={< AdminDashboard/>} />


        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  );
}

export default App;

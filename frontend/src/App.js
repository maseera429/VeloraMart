import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Products from "./Products";
import ProductDetails from "./ProductDetails";
import Cart from "./Cart";
import Orders from "./Orders";
import Login from "./Login";
import Register from "./Register";
import Footer from "./Footer";
import { useContext } from "react";
import { CartContext } from "./CartContext";
import Wishlist from "./Wishlist";
import OrderSuccess from "./OrderSuccess";
import { CartProvider } from "./CartContext";
import { WishlistProvider } from "./WishlistContext";
import Checkout from "./Checkout";
import Payment from "./Payment";
import Profile from "./Profile";

import "./App.css";
function Navbar() {

  const { cart } = useContext(CartContext);

  return (

    <nav className="navbar">

    <div className="logo">

  🛒

  <span className="logo1">Velora</span>

  <span className="logo2">Mart</span>

</div>

      <div className="nav-links">

        <Link to="/">Products</Link>

        <Link to="/cart">
          Cart ({cart.length})
        </Link>

        <Link to="/orders">Orders</Link>

        <Link to="/login">Login</Link>

        <Link to="/register">Register</Link>
        <Link to="/wishlist">❤️ Wishlist</Link>
        <Link to="/profile">👤 Profile</Link>

      </div>

    </nav>

  );

}

function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <BrowserRouter>

      <Navbar />

          <Routes>
            <Route path="/" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route
  path="/success"
  element={<OrderSuccess />}
/>
            <Route
path="/checkout"
element={<Checkout />}
/>
            <Route
path="/payment"
element={<Payment />}
/>
            <Route
path="/profile"
element={<Profile />}
/>
          </Routes>

          <Footer />

        </BrowserRouter>
      </CartProvider>
    </WishlistProvider>
  );
}

export default App;
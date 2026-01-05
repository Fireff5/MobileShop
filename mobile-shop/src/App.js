import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Welcome from "./components/Welcome";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { CartProvider } from "./context/CartContext";
import Checkout from "./components/Checkout";
import OrderSuccess from "./pages/OrderSuccess";



const App = () => {
  const [cart, setCart] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false); 

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    alert(`${product.name} added to cart 🛒`);
  };

  return (
    <CartProvider>
      <Router>
        {loggedIn ? (
          <>
            <Navbar cartCount={cart.length} />

            <main className="flex-grow min-h-screen">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route
                  path="/products"
                  element={<Products addToCart={addToCart} />}
                />
                <Route path="/cart" element={<Cart cart={cart} />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-success" element={<OrderSuccess />} />
              </Routes>
            </main>

            <Footer />
          </>
        ) : (
          <Routes>
            <Route path="*" element={<Welcome />} />
            <Route path="/login" element={<Login onLogin={() => setLoggedIn(true)} />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Login onLogin={() => setLoggedIn(true)} />} />
            
          </Routes>
        )}
      </Router>
    </CartProvider>
  );
};

export default App;

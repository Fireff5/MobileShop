import React from "react";
import { useCart } from "../context/CartContext";
import "./Cart.css";

const Cart = () => {
  const { cartItems } = useCart();

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="cart-empty">Cart is empty</p>
      ) : (
        <ul className="cart-list">
          {cartItems.map((item, idx) => (
            <li key={idx} className="cart-item">
              <img
                src={item.image}
                alt={item.name}
                className="cart-item-image"
              />
              <div className="cart-item-details">
                <span className="cart-item-name">{item.name}</span>
                <span className="cart-item-brand">{item.brand}</span>
                <span className="cart-item-price">₹{item.price}</span>
                <span className="cart-item-quantity">Qty: 1</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Cart;

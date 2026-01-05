import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./OrderSuccess.css";

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { order, product } = location.state || {};

  useEffect(() => {
    // ✅ Play sound when page loads
    const audio = new Audio("/sounds/success.mp3");
      audio.preload = "auto"; 
    audio.play().catch((err) => console.error("Sound error:", err));
  }, []);

  return (
    <div className="success-container">
      <div className="success-card">
        <div className="success-icon">✅</div>
        <h1>Order Placed Successfully!</h1>
        <p>{order?.message || "Thank you for shopping with us!"}</p>

        {product && (
          <div className="product-summary">
            <h3>{product.name}</h3>
            <p>Price: ₹{product.price}</p>
            <p>Quantity: 1</p>
            <p>Total: ₹{product.price}</p>
          </div>
        )}

        <button className="success-btn" onClick={() => navigate("/products")}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;  
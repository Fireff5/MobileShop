import React from "react";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

const ProductCard = ({ product, addToCart }) => {
  const navigate = useNavigate();

  const handleAddToCart = () => {
    addToCart(product);
    navigate("/cart");
  };

  const handleBuyNow = () => {
    navigate("/checkout", { state: { product } });
  };

  return (
    <div className="product-card">
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      {/* Product Info */}
      <h3 className="product-title">{product.name}</h3>
      <p className="product-brand">{product.brand}</p>
      <p className="product-price">₹{product.price}</p>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
        <button onClick={handleAddToCart} className="btn btn-cart">
          Add to Cart
        </button>
        <button onClick={handleBuyNow} className="btn btn-buy">
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

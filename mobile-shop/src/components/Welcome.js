import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Welcome.css";

const Welcome = () => {
  const navigate = useNavigate();

  const goToLogin = () => {
    navigate("/login"); // navigate to login page
  };

  // Create floating background bubbles
  useEffect(() => {
    const container = document.querySelector(".welcome-container");
    for (let i = 0; i < 15; i++) {
      const bubble = document.createElement("span");
      bubble.className = "bubble";
      bubble.style.left = Math.random() * 100 + "vw";
      bubble.style.animationDuration = 5 + Math.random() * 10 + "s";
      bubble.style.opacity = Math.random();
      container.appendChild(bubble);
    }
  }, []);

  return (
    <div className="welcome-container">
      {/* Top navigation */}
      <div className="top-nav">
        <button onClick={goToLogin} className="login-btn">
          Login
        </button>
      </div>

      {/* Center content */}
      <div className="welcome-content">
        <h1 className="welcome-title">📱 Welcome to Rilwan's Mobile Shop</h1>
        <p className="welcome-subtitle">
          Your one-stop destination for the latest smartphones purchase website.
        </p>
        <p className="contact-me"> Contact : 6374123313,<br></br>
                                   Email :rilwanmobiles@gmail.com,<br></br>
                                   Address :123, Mobile St, Tech City.</p>
      </div>
    </div>
  );
};

export default Welcome;

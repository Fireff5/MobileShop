import React from "react";
import "./Footer.css";
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white text-center p-4 mt-8">
      <p>© {new Date().getFullYear()} Rilwan's MobileShop. All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;

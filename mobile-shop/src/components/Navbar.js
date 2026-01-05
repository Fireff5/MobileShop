import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Search } from "lucide-react";
import "./Navbar.css";
import { AiFillProduct } from "react-icons/ai";
import { IoHome } from "react-icons/io5";

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="navbar-container">
{/* Search Bar */}
<div className="search-container">
  <input
    type="text"
    placeholder="Search for mobiles, brands..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
  />
  <button onClick={handleSearch}>
    <Search className="text-black" size={20} />
  </button>
</div>

{/* Right - Menu */}
<div className="menu">
  <div className="flex justify-between items-center">
  <Link to="/" className="logo text-2xl font-bold tracking-wide">
    <IoHome size={20} />
  </Link>
</div>

  <Link to="/products"><AiFillProduct size={20} /> Products</Link>
  <Link to="/cart">
    <ShoppingCart size={20} />
    <span className="hidden sm:inline">Cart</span>
  </Link>

</div>
    </nav>
  );
};

export default Navbar;

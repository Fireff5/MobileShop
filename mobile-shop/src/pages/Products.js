import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data";
import { useCart } from "../context/CartContext";
import "./Products.css";

const Products = () => {
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("All");
  const [priceFilter, setPriceFilter] = useState("All");

  const { addToCart } = useCart(); 
  const location = useLocation();


  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchQuery = params.get("search") || "";
    setSearch(searchQuery);
    const brand = params.get("brand");
    if (brand) setBrandFilter(brand);
  }, [location.search]);


  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  const brands = ["All", ...new Set(products.map((p) => p.brand))];

  const filteredProducts = products.filter((p) => {
    const matchesBrand = brandFilter === "All" || p.brand === brandFilter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());

    let matchesPrice = true;
    if (priceFilter === "under20k") matchesPrice = p.price < 20000;
    else if (priceFilter === "20k-50k") matchesPrice = p.price >= 20000 && p.price <= 50000;
    else if (priceFilter === "above50k") matchesPrice = p.price > 50000;

    return matchesBrand && matchesSearch && matchesPrice;
  });

  return (
    <div className="flex flex-col md:flex-row gap-8 p-4">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-1/4 bg-white p-4 rounded-xl shadow">
        <h3 className="text-xl font-bold mb-4">Filters</h3>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search mobiles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 border rounded-lg mb-4 focus:outline-none focus:ring focus:ring-blue-300"
        />

        {/* Brand Filter */}
        <h4 className="font-semibold mb-2">Brand</h4>
        <select
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
          className="w-full p-2 border rounded-lg mb-4"
        >
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        {/* Price Filter */}
        <h4 className="font-semibold mb-2">Price Range</h4>
        <div className="space-y-2">
          <button
            onClick={() => setPriceFilter("under20k")}
            className={`w-full border p-2 rounded ${
              priceFilter === "under20k"
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            Under ₹20,000
          </button>
          <button
            onClick={() => setPriceFilter("20k-50k")}
            className={`w-full border p-2 rounded ${
              priceFilter === "20k-50k"
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            ₹20,000 - ₹50,000
          </button>
          <button
            onClick={() => setPriceFilter("above50k")}
            className={`w-full border p-2 rounded ${
              priceFilter === "above50k"
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            Above ₹50,000
          </button>
          <button
            onClick={() => setPriceFilter("All")}
            className={`w-full border p-2 rounded ${
              priceFilter === "All"
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            Clear Filter
          </button>
        </div>
      </aside>

      {/* Products Grid */}
      <main className="flex-1">
        <h2 className="text-3xl font-bold mb-6 text-center">Available Mobiles</h2>

        {filteredProducts.length === 0 ? (
          <p className="text-gray-500 text-center">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Products;

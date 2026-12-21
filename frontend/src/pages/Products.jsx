
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import "./Products.css";

function Products() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const { cartCount, addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: "Premium T-Shirt",
      category: "Fashion",
      price: 499,
      oldPrice: 799,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
      id: 2,
      name: "Stylish Sneakers",
      category: "Footwear",
      price: 1499,
      oldPrice: 1999,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
      id: 3,
      name: "Classic Wrist Watch",
      category: "Accessories",
      price: 999,
      oldPrice: 1499,
      image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600"
    },
    {
      id: 4,
      name: "Wireless Headphones",
      category: "Electronics",
      price: 1299,
      oldPrice: 1799,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
      id: 5,
      name: "Casual Jacket",
      category: "Fashion",
      price: 1799,
      oldPrice: 2299,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    },
    {
      id: 6,
      name: "Smart Watch",
      category: "Electronics",
      price: 2499,
      oldPrice: 3299,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
      id: 7,
      name: "Travel Backpack",
      category: "Accessories",
      price: 899,
      oldPrice: 1299,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
      id: 8,
      name: "Running Shoes",
      category: "Footwear",
      price: 1999,
      oldPrice: 2599,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    }
  ];

  const categories = [
    "All",
    "Fashion",
    "Electronics",
    "Footwear",
    "Accessories"
  ];

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || product.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div className="products-page">

      {/* Navbar */}
      <nav className="product-navbar">

        <Link to="/home" className="product-brand">
          Shop<span>IT.</span>
        </Link>

        <div className="product-nav-links">
          <Link to="/home">Home</Link>
          <Link to="/products" className="active">Products</Link>
          <Link to="/">Logout</Link>
        </div>

        <Link to="/cart" className="cart-button">
          🛒 Cart <span>{cartCount}</span>
        </Link>

      </nav>

      {/* Page Banner */}
      <section className="product-banner">
        <div>
          <span>SHOP THE LATEST COLLECTION</span>
          <h1>Explore Our Products</h1>
          <p>Find your favourite products at great prices.</p>
        </div>
        <div className="banner-icon">🛍️</div>
      </section>

      {/* Products Section */}
      <section className="product-content">

        <div className="product-title">
          <div>
            <h2>Our Collection</h2>
            <p>Discover products selected for you.</p>
          </div>

          <span>{filteredProducts.length} Products</span>
        </div>

        {/* Search */}
        <div className="product-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search your favourite products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Categories */}
        <div className="category-filters">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "filter-active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="shop-products-grid">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => (

              <div className="shop-card" key={product.id}>

                <div className="shop-card-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-tag">Special Price</span>
                </div>

                <div className="shop-card-details">

                  <span className="shop-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <div className="shop-price">
                    <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                    <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
                  </div>

                  <button
                    className="add-cart-btn"
                    onClick={() => {
                      addToCart(product);
                      alert(product.name + " added to cart!");
                    }}
                  >
                    + Add to Cart
                  </button>

                </div>

              </div>

            ))

          ) : (

            <div className="no-products">
              <h2>😕 No Products Found</h2>
              <p>Try searching with another product name.</p>
            </div>

          )}

        </div>

      </section>

      {/* Footer */}
      <footer className="product-footer">
        <h2>Shop<span>IT.</span></h2>
        <p>Your favourite shopping destination.</p>
        <p>© 2026 ShopIT. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Products;

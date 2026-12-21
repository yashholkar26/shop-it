
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {

  const categories = [
    { icon: "👕", name: "Fashion", desc: "Latest fashion trends" },
    { icon: "📱", name: "Electronics", desc: "Smart gadgets & devices" },
    { icon: "⌚", name: "Accessories", desc: "Style your lifestyle" },
    { icon: "👟", name: "Footwear", desc: "Step into comfort" }
  ];

  const featured = [
    { icon: "👕", name: "Premium T-Shirt", price: "₹499" },
    { icon: "⌚", name: "Classic Watch", price: "₹999" },
    { icon: "👟", name: "Running Shoes", price: "₹1,499" },
    { icon: "🎧", name: "Wireless Headphones", price: "₹799" }
  ];

  return (
    <div className="home-page">

      {/* Navbar */}
      <nav className="navbar">

        <Link to="/home" className="brand">
          Shop<span>IT.</span>
        </Link>

        <div className="nav-links">
          <Link to="/home" className="active">Home</Link>
          <Link to="/products">Products</Link>
          <a href="#categories">Categories</a>
          <Link to="/">Logout</Link>
        </div>

        <Link to="/products" className="nav-shop-btn">
          Shop Now
        </Link>

      </nav>

      {/* Hero Section */}
      <section className="hero-section">

        <div className="hero-text">

          <span className="hero-tag">
            ✨ YOUR ONE-STOP SHOPPING DESTINATION
          </span>

          <h1>
            Discover Your
            <span> Style & More.</span>
          </h1>

          <p>
            Explore amazing products, discover new trends
            and enjoy a wonderful shopping experience
            with ShopIT.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="primary-btn">
              Explore Products →
            </Link>

            <a href="#categories" className="secondary-btn">
              Explore Categories
            </a>
          </div>

          <div className="hero-info">
            <div>
              <h3>Quality</h3>
              <p>Products</p>
            </div>

            <div>
              <h3>Easy</h3>
              <p>Shopping</p>
            </div>

            <div>
              <h3>Great</h3>
              <p>Experience</p>
            </div>
          </div>

        </div>

        <div className="hero-visual">
          <div className="hero-circle">
            <span>🛍️</span>
          </div>

          <div className="floating-card">
            <span>🎉</span>
            <div>
              <strong>Happy Shopping!</strong>
              <small>Welcome to ShopIT</small>
            </div>
          </div>
        </div>

      </section>

      {/* Categories */}
      <section className="category-section" id="categories">

        <div className="section-heading">
          <span>EXPLORE OUR COLLECTION</span>
          <h2>Shop By Categories</h2>
          <p>Find everything you love in one place.</p>
        </div>

        <div className="category-grid">

          {categories.map((item, index) => (
            <Link
              to="/products"
              className="category-card"
              key={index}
            >
              <div className="category-icon">
                {item.icon}
              </div>

              <h3>{item.name}</h3>
              <p>{item.desc}</p>

              <span className="category-arrow">
                Explore →
              </span>
            </Link>
          ))}

        </div>

      </section>

      {/* Featured Products */}
      <section className="featured-section">

        <div className="section-heading">
          <span>OUR TOP PICKS</span>
          <h2>Featured Products</h2>
          <p>Discover some of our popular picks.</p>
        </div>

        <div className="featured-grid">

          {featured.map((item, index) => (
            <div className="featured-card" key={index}>

              <div className="featured-image">
                {item.icon}
              </div>

              <h3>{item.name}</h3>
              <h4>{item.price}</h4>

              <Link to="/products">
                View Products →
              </Link>

            </div>
          ))}

        </div>

        <div className="view-all">
          <Link to="/products">
            View All Products →
          </Link>
        </div>

      </section>

      {/* Promotional Banner */}
      <section className="promo-section">

        <div>
          <span>WELCOME TO SHOPIT</span>
          <h2>Your Shopping Journey Starts Here!</h2>
          <p>Explore our collection and find your favourites.</p>
        </div>

        <Link to="/products">
          Start Shopping →
        </Link>

      </section>

      {/* Footer */}
      <footer className="home-footer">

        <h2>Shop<span>IT.</span></h2>

        <p>
          Making your shopping experience simple and enjoyable.
        </p>

        <div className="footer-links">
          <Link to="/home">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/">Logout</Link>
        </div>

        <hr />

        <p className="copyright">
          © 2026 ShopIT. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

export default Home;

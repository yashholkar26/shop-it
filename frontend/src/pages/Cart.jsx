import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import "./Cart.css";

function Cart() {
  const {
    cart,
    cartCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const shipping = cart.length === 0 ? 0 : cartTotal >= 999 ? 0 : 99;
  const tax = Math.round(cartTotal * 0.05);
  const finalTotal = cartTotal + shipping + tax;

  return (
    <div className="cart-page">
      <nav className="cart-navbar">
        <Link to="/home" className="cart-brand">
          Shop<span>IT.</span>
        </Link>

        <div className="cart-nav-links">
          <Link to="/home">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/">Logout</Link>
        </div>

        <div className="cart-current">
          🛒 Cart <span>{cartCount}</span>
        </div>
      </nav>

      <main className="cart-main">
        <div className="cart-heading">
          <div>
            <span>YOUR SHOPPING BAG</span>
            <h1>Shopping Cart</h1>
          </div>
          {cart.length > 0 && (
            <button className="clear-cart" onClick={clearCart}>
              Clear Cart
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <section className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <Link to="/products" className="continue-shopping">
              Continue Shopping
            </Link>
          </section>
        ) : (
          <div className="cart-layout">
            <section className="cart-items">
              {cart.map((item) => (
                <article className="cart-item" key={item.id}>
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="cart-item-info">
                    <span className="cart-item-category">{item.category}</span>
                    <h2>{item.name}</h2>
                    <strong>
                      ₹{item.price.toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <div className="quantity-control">
                    <button
                      aria-label={`Decrease ${item.name} quantity`}
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>

                  <div className="cart-item-total">
                    <strong>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </strong>
                    <button
                      className="remove-item"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}

              <Link to="/products" className="back-to-products">
                ← Continue Shopping
              </Link>
            </section>

            <aside className="order-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal ({cartCount} items)</span>
                <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <strong>{shipping === 0 ? "FREE" : `₹${shipping}`}</strong>
              </div>

              <div className="summary-row">
                <span>Estimated Tax</span>
                <strong>₹{tax.toLocaleString("en-IN")}</strong>
              </div>

              {shipping > 0 && (
                <p className="shipping-note">
                  Add ₹{(999 - cartTotal).toLocaleString("en-IN")} more for free shipping
                </p>
              )}

              <hr />

              <div className="summary-total">
                <span>Total</span>
                <strong>₹{finalTotal.toLocaleString("en-IN")}</strong>
              </div>

              <button className="checkout-button">
                Proceed to Checkout
              </button>

              <p className="secure-checkout">🔒 Secure checkout</p>
            </aside>
          </div>
        )}
      </main>

      <footer className="cart-footer">
        <h2>Shop<span>IT.</span></h2>
        <p>© 2026 ShopIT. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Cart;
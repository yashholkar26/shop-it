
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService.js";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setLoading(true);
      await loginUser(email.trim(), password);
      navigate("/home");

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <div className="login-card login-split">
        <section className="login-visual" aria-label="ShopIT introduction">
          <Link to="/home" className="login-brand">
            Shop<span>IT.</span>
          </Link>

          <div className="login-visual-content">
            <span className="login-tag">WELCOME BACK</span>
            <h1>Great finds are waiting for you.</h1>
            <p>Sign in to continue shopping and manage your favourites.</p>
          </div>

          <div className="login-badge">
            <span>🛍️</span>
            <div>
              <strong>Easy & secure shopping</strong>
              <small>Discover something new every day</small>
            </div>
          </div>
        </section>

        <section className="login-form-panel">
          <div className="logo">
            <span>Shop IT.</span>
          </div>

          <h2>Welcome Back</h2>
          <p className="subtitle">Login to continue to your account.</p>

          <form onSubmit={handleLogin}>
            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              autoComplete="email"
              required
            />

            <label htmlFor="password">Password</label>
            <div className="password-box">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <div className="login-options">
              <label className="remember">
                <input type="checkbox" />
                Remember me
              </label>
              <a href="#forgot">Forgot Password?</a>
            </div>

            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <button className="google-btn" type="button">
            <span className="google-icon">G</span>
            Continue with Google
          </button>

          <p className="signup-text">
            Don't have an account?
            <Link to="/register"> Sign up</Link>
          </p>
        </section>
      </div>

    </div>
  );
}

export default Login;

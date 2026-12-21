
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

    const response = await fetch(
  `http://localhost:3001/users?email=${encodeURIComponent(email.trim())}`
);

      if (!response.ok) {
        throw new Error("Server connection failed");
      }

      const users = await response.json();

      const user = users.find(
        (u) => u.password === password
      );

      if (user) {
        alert(`Welcome ${user.name}!`);
        navigate("/home");
      } else {
        alert("Invalid Email or Password!");
      }

    } catch (error) {
      console.error("Login Error:", error);
      alert("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="logo">
          <span>Shop IT..</span>
        </div>

        <h2>Welcome Back!</h2>

        <p className="subtitle">
          Login to continue shopping with us.
        </p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <div className="password-box">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </span>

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
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <button className="google-btn" type="button">
          G &nbsp; Continue with Google
        </button>

        <p className="signup-text">
          Don't have an account?
          <Link to="/register"> Sign Up</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;


import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./Login.jsx";
import Register from "./Register.jsx";
import Home from "./Home.jsx";
import Products from "./Products.jsx";
import Cart from "./Cart.jsx";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Login Page */}
        <Route
          path="/"
          element={<Login />}
        />

        {/* Register Page */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* Home Page */}
        <Route
          path="/home"
          element={<Home />}
        />

        {/* Products Page */}
        <Route
          path="/products"
          element={<Products />}
        />

        {/* Cart Page */}
        <Route
          path="/cart"
          element={<Cart />}
        />

        {/* Unknown URL */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;

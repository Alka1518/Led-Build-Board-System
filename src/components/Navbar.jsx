import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import logo from "../assets/icon.png";
import {
  FaShoppingCart,
  FaUserCircle,
  FaHeart,
  FaSearch,
} from "react-icons/fa";

function Navbar() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  const location = useLocation();

  // ✅ Load counts
  const loadCounts = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setCartCount(cart.length);
    setWishlistCount(wishlist.length);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadCounts();
  }, [location]);

  useEffect(() => {
    window.addEventListener("storage", loadCounts);
    return () => window.removeEventListener("storage", loadCounts);
  }, []);

  return (
    <nav
      className="navbar navbar-expand-lg px-4 fixed-top"
      style={{
        backgroundColor: "#ffc107",
        zIndex: 1000,
      }}
    >
      {/* LOGO */}
      <NavLink className="navbar-brand text-dark fw-bold" to="/">
        <img
          src={logo}
          alt="logo"
          height="40"
          className="rounded-circle me-2"
        />
      </NavLink>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="mainNavbar">
        {/* CENTER MENU */}
        <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
          <li className="nav-item">
            <NavLink className="nav-link text-dark fw-semibold" to="/">
              Home
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link text-dark fw-semibold" to="/services">
              Services
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link text-dark fw-semibold" to="/gallery">
              Gallery
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link text-dark fw-semibold" to="/contact">
              Contact
            </NavLink>
          </li>

          {/* LOGIN */}
          <li className="nav-item">
            <NavLink
              className="nav-link text-dark fw-semibold"
              to="/login"
            >
              Login
            </NavLink>
          </li>

          {/* REGISTER */}
          <li className="nav-item">
            <NavLink
              className="nav-link text-dark fw-semibold"
              to="/register"
            >
              Register
            </NavLink>
          </li>
        </ul>

        {/* RIGHT ICONS */}
        <div className="d-flex gap-4 align-items-center fs-5 position-relative">
          {/* SEARCH */}
          <NavLink to="/search" className="text-dark">
            <FaSearch />
          </NavLink>

          {/* WISHLIST */}
          <div style={{ position: "relative" }}>
            <NavLink to="/wishlist" className="text-dark">
              <FaHeart />
            </NavLink>

            {wishlistCount > 0 && (
              <span
                className="badge bg-danger"
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-10px",
                  fontSize: "10px",
                }}
              >
                {wishlistCount}
              </span>
            )}
          </div>

          {/* CART */}
          <div style={{ position: "relative" }}>
            <NavLink to="/cart" className="text-dark">
              <FaShoppingCart />
            </NavLink>

            {cartCount > 0 && (
              <span
                className="badge bg-dark"
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-10px",
                  fontSize: "10px",
                }}
              >
                {cartCount}
              </span>
            )}
          </div>

          {/* PROFILE */}
          <NavLink to="/profile" className="text-dark">
            <FaUserCircle />
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

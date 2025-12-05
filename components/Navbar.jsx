// src/components/Navbar.jsx
import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import GlobalContext from "../state/globalContext";
import "./Navbar.css";

function Navbar() {
  const { user, cart } = useContext(GlobalContext);

  return (
    <nav className="navbar navbar-expand-lg bg-dark bg-gradient" data-bs-theme="dark">
      <div className="container-fluid">

        {/* Brand */}
        <Link className="navbar-brand fw-bold" to="/">
          My Online Store
        </Link>

        {/* Mobile toggle button overkill but i wanted to try it */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/*  Simple Collapsible Menu */}
        <div className="collapse navbar-collapse" id="navMenu">

          {/* Left-aligned menu */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <NavLink to="/" className="nav-link">
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/catalog" className="nav-link">
                Catalog
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className="nav-link">
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className="nav-link">
                Contact
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/admin" className="nav-link">
                Admin
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/cart" className="nav-link">
                Cart {cart?.length > 0 ? `(${cart.length})` : ""}
              </NavLink>
            </li>

          </ul>

          {/* Right side user greeting */}
          <div className="navbar-user text-light fw-light">
            {user?.name
              ? `Welcome, ${user.name} 👋`
              : "Welcome, mysterious stranger!"}
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;

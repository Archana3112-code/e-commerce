import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Navbar() {
  // Controls whether the menu is open on small screens
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems } = useCart(); // live cart count from context

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        🛍️ ShopEasy
      </Link>

      {/* Hamburger button (only visible on mobile) */}
      <button
        className="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        ☰
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <NavLink to="/" end onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/cart" onClick={closeMenu}>
          🛒 Cart
          <span className="cart-badge">{totalItems}</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;

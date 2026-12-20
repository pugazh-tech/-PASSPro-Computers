
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      {/* PASSPro Company Logo */}

      <Link
        to="/"
        className="logo"
        onClick={closeMenu}
        aria-label="PASSPro Computers Home"
      >
        <img
          src="/images/passpro-logo.svg"
          alt="PASSPro Computers"
          className="navbar-logo"
        />
      </Link>

      {/* Navigation Links */}

      <ul
        id="main-navigation"
        className={`nav-links ${menuOpen ? "active" : ""}`}
      >

        <li>
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
        </li>

        <li>
          <Link to="/#about" onClick={closeMenu}>
            About
          </Link>
        </li>

        <li>
          <Link to="/solutions" onClick={closeMenu}>
            Solutions
          </Link>
        </li>

        <li>
          <Link to="/#projects" onClick={closeMenu}>
            Projects
          </Link>
        </li>

        <li>
          <Link to="/contact" onClick={closeMenu}>
            Contact
          </Link>
        </li>

        <li>
          <Link to="/enquiry" onClick={closeMenu}>
            Enquiry
          </Link>
        </li>

      </ul>

      {/* Enquiry Button */}

      <Link
        to="/enquiry"
        className="nav-button"
        onClick={closeMenu}
      >
        Let's Talk <span>↗</span>
      </Link>

      {/* Mobile Menu Button */}

      <button
        type="button"
        className={`menu-toggle ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={
          menuOpen
            ? "Close navigation menu"
            : "Open navigation menu"
        }
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

    </nav>
  );
}

export default Navbar;

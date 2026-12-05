

import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import churchLogo from "../assets/churchlogo.jpeg";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="header-brand" onClick={closeMenu}>
          <img
            src={churchLogo}
            alt="Jesus Family Church Australia"
          />
          <div className="header-church-name">
            <span>JESUS FAMILY CHURCH</span>
            <strong>AUSTRALIA</strong>
          </div>
        </Link>

        <nav
          id="main-navigation"
          className={`nav-links ${menuOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/about" onClick={closeMenu}>About Us</Link>
          <Link to="/christian-beliefs" onClick={closeMenu}>Our Beliefs</Link>
          <Link to="/ministries" onClick={closeMenu}>Ministries</Link>
          <Link to="/whats-happening" onClick={closeMenu}>What's Happening</Link>
          <Link to="/sermons" onClick={closeMenu}>Sermons</Link>
          <Link to="/gallery" onClick={closeMenu}>Gallery</Link>
          <Link to="/give" onClick={closeMenu}>Give</Link>
          <Link to="/prayer-request" onClick={closeMenu}>Prayer Request</Link>
          <Link to="/get-in-touch" onClick={closeMenu}>Get In Touch</Link>
        </nav>

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>
  );
}

export default Header;

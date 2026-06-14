import React, { useState } from "react";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["Home", "Couple", "Events", "Gallery"];

  const scrollTo = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });

    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Pulsing heart */}
        <svg className="heart-svg" width="36" height="36" viewBox="0 0 36 36">
          <path
            d="M18 31 C18 31 3 21 3 11 C3 6.5 6.5 3 11 3 C14 3 16.5 4.5 18 7 C19.5 4.5 22 3 25 3 C29.5 3 33 6.5 33 11 C33 21 18 31 18 31Z"
            fill="#f26147"
          />
        </svg>

        {/* Desktop nav */}
        <ul className={`nav-list${menuOpen ? " open" : ""}`}>
          {links.map((l) => (
            <li key={l}>
              <button className="nav-link-btn" onClick={() => scrollTo(l)}>
                {l}
              </button>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className="burger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
};
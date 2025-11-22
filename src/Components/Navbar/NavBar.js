import React, { useState, useEffect } from 'react';
import './NavBar.css';
import { Link } from 'react-scroll';

export const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Toggle menu for mobile
  const toggleMenu = () => setMenuOpen(!menuOpen);

  // Add background on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) setScrolled(true);
      else setScrolled(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-logo">Aditya</div>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link
          to="intro"
          smooth={true}
          duration={500}
          className="NavbarListItems"
          onClick={() => setMenuOpen(false)}
        >
          Home
        </Link>
        <Link
          to="skills"
          smooth={true}
          duration={500}
          className="NavbarListItems"
          onClick={() => setMenuOpen(false)}
        >
          About
        </Link>
        <Link
          to="projects"
          smooth={true}
          duration={500}
          className="NavbarListItems"
          onClick={() => setMenuOpen(false)}
        >
          Projects
        </Link>
        <button className="NavbarContactButton" onClick={() => window.location.href = '#contact'}>
          <i className="fa-regular fa-message"></i>
          Contact
        </button>
      </div>

      <div className={`hamburger ${menuOpen ? 'active' : ''}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
};

export default NavBar;

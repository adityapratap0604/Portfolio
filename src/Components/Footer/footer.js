import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <h2 className="footer-logo">Aditya Pratap Singh</h2>
        <p className="footer-desc">
          Crafting modern, intelligent, and elegant digital experiences.
        </p>

        <div className="footer-links">
          <a href="#intro">Home</a>
          <a href="#skills">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-socials">
          <a href="https://github.com/your-github" target="_blank" rel="noreferrer">
            <i className="fab fa-github"></i>
          </a>
          <a href="https://linkedin.com/in/your-linkedin" target="_blank" rel="noreferrer">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="mailto:yourmail@example.com">
            <i className="fa-regular fa-envelope"></i>
          </a>
        </div>

        <hr className="footer-divider" />

        <p className="footer-bottom">
          © {new Date().getFullYear()} Aditya Pratap Singh | Built with ❤️ using React
        </p>
      </div>
    </footer>
  );
};

export default Footer;

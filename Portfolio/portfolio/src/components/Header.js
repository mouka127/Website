import React, { useState } from "react";
import "../styles/header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="header" id="headerJs">
      <div className="left-section" id="leftSectionJs">
        <p className="side-bar" id="sideBar" onClick={() => setMenuOpen(!menuOpen)}>
          &#9776;
        </p>

        <div className={`side-bar-menu ${menuOpen ? "show" : ""}`}>
          <ul>
            <li><a href="#about" className="link">About</a></li>
            <li><a href="#portfolio" className="link">Portfolio</a></li>
            <li><a href="#projects" className="link">Projects</a></li>
          </ul>
        </div>

        <a className="link" href="#about"><p className="about-button">About</p></a>
        <a className="link" href="#portfolio"><p className="portfolio-button">Portfolio</p></a>
        <a className="link" href="#projects"><p className="projects-button">Projects</p></a>
      </div>

      <img className="logo" src="pics/logo2.png" alt="Logo" />

      <div className="right-section">
        <a href="https://www.linkedin.com/in/ahmed-mabrouk-79020621a" target="_blank" rel="noreferrer">
          <img className="link-logo" src="../linkedin3.png" alt="LinkedIn" />
        </a>
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          <img className="link-logo" src="../github.png" alt="GitHub" />
        </a>
        <a href="Curriculum_Vitae.pdf" target="_blank" rel="noreferrer">
          <img className="link-logo" src="../cv.png" alt="CV" />
        </a>
        <a href="mailto:ahmed09pq@icloud.com" target="_blank" rel="noreferrer">
          <img className="link-logo" src="../gmail2.png" alt="Gmail" />
        </a>
      </div>
    </div>
  );
}

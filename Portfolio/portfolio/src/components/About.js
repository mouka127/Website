import React from "react";
import "../styles/about.css";

export default function About() {
  return (
    <div id="about" className="about-section">
      <div className="about-keywords">
        <p className="keyword">Ambitious</p>
        <p className="keyword">Open-Minded</p>
        <p className="keyword">Hard Worker</p>
      </div>
      <div className="about-text">
        <p>
          I am a B.Sc Computer Engineering student at the Royal Institute of Technology with a growing passion 
          for innovation and technology. I am constantly seeking new ways to leverage data and cutting-edge 
          technologies to solve complex problems and create impactful solutions...
        </p>
      </div>
    </div>
  );
}
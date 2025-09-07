import React from "react";
import Cardbox from "./CardBox";
import "../styles/portfolio.css";

export default function Portfolio() {
  return (
    <>
      <div className="portfolio-header-section">
        <p className="portfolio-title">Portfolio</p>
      </div>

      <div id="portfolio" className="portfolio-section">
        <Cardbox
          image="../linkedin3.png"
          caption="LinkedIn Profile"
          text="My LinkedIn profile where I share my professional journey and achievements."
          link="https://www.linkedin.com/in/ahmed-mabrouk-79020621a"
        />
        <Cardbox
          image="../github.png"
          caption="GitHub Projects"
          text="A showcase of my open-source projects and coding experiments."
          link="https://github.com/"
        />
      </div>
    </>
  );
}

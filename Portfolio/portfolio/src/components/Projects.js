import React from "react";
import Cardbox from "./CardBox";
import "../styles/projects.css";

export default function Projects() {
  return (
    <>
      <div className="projects-header-section">
        <p className="projects-title">Projects</p>
      </div>

      <div id="projects" className="projects-section">
        <Cardbox
          image="../logo2.png"
          caption="Personal Website"
          text="This portfolio website itself is a project that strengthened my frontend skills in React, UI/UX design, and web development."
          link="https://github.com/"
        />
        <Cardbox
          image="../linkedin3.png"
          caption="Other Project"
          text="Another personal project where I explored data analytics and problem solving."
        />
      </div>
    </>
  );
}

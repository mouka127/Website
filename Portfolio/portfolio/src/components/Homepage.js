import React from "react";
import "../styles/homepage.css";

export default function Homepage() {
  return (
    <div className="homepage-section">
      <div className="homepage-info">
        <h1 className="hello">Hello!</h1>
        <p className="name">
          I Am
          <span style={{ "--i": 4 }} data-text="a Passionate Student"> a Passionate Student</span>
          <span style={{ "--i": 3 }} data-text="a Devoted Seeker of Knowledge"> a Devoted Seeker of Knowledge</span>
          <span style={{ "--i": 2 }} data-text="a Tech Advocate"> a Tech Advocate</span>
          <span style={{ "--i": 1 }} data-text="Ahmed Mabrouk"> Ahmed Mabrouk</span>
        </p>
        <a href="mailto:ahmed09pq@icloud.com" target="_blank" rel="noreferrer" className="contact-link">
          <button className="contact-me">Contact Me</button>
        </a>
      </div>
    </div>
  );
}

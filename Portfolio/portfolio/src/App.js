import React from "react";

import Header from "./components/Header";
import Homepage from "./components/Homepage";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Projects from "./components/Projects";
import ScrollToTop from "./components/ScrollToTop";

import "./styles/header.css";
import "./styles/homepage.css";
import "./styles/about.css";
import "./styles/portfolio.css";
import "./styles/projects.css";

function App() {
  return (
    <div id="top">
      <Header />
      <Homepage />
      <About />
      <Portfolio />
      <Projects />
      <ScrollToTop />
    </div>
  );
}

export default App;

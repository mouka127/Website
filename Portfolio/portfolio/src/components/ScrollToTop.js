import React, { useEffect, useState } from "react";
import "../styles/general.css";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    visible && (
      <a href="#top">
        <button
          src="../arrowup.webp"
          className="scroll-to-top-img"
          id="scrollImg"
          alt="Scroll to top"
        />
      </a>
    )
  );
}

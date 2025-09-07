import React from "react";

export default function CardBox({ image, caption, text, link }) {
  return (
    <div className="portfolio-box">
      <div className="portfolio-header">
        <div className="portfolio-pic">
          <img className="portfolio-img" src={image} alt={caption} />
        </div>
        <p className="portfolio-caption">{caption}</p>
      </div>
      <div className="portfolio-info">
        <p>{text}</p>
        {link && (
          <a href={link} target="_blank" rel="noreferrer" className="link">
            <p className="link-text">See more</p>
          </a>
        )}
      </div>
    </div>
  );
}
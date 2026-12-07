import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function TechMarquee() {
  const { marqueeTech } = portfolioData;

  // Double the list for seamless infinite loop
  const displayItems = [...marqueeTech, ...marqueeTech];

  return (
    <div className="marquee-wrapper">
      <div className="marquee-track">
        {displayItems.map((item, idx) => (
          <div className="marquee-item" key={idx}>
            <span
              className="marquee-dot"
              style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}` }}
            ></span>
            <span className="marquee-name">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import './MarketTabs.css';

const MarketTabs = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="market-tabs-container">
      <div className="tabs-list">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`tab-item ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MarketTabs;

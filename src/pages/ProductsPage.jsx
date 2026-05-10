import React from 'react';
import Header from '../components/Header';
import './ProductsPage.css';

const products = [
  {
    id: 'supercharts',
    title: 'Supercharts',
    description: 'Advanced charting tools for precise technical analysis. Features 100+ indicators and smart drawing tools.',
    icon: '📈',
    isNew: false
  },
  {
    id: 'screener',
    title: 'Stock Screener',
    description: 'Filter stocks based on specific technical and fundamental criteria. Find the best trading opportunities.',
    icon: '🔍',
    isNew: false
  },
  {
    id: 'crypto-screener',
    title: 'Crypto Screener',
    description: 'Discover the most volatile and trending cryptocurrencies in real-time.',
    icon: '₿',
    isNew: true
  },
  {
    id: 'heatmap',
    title: 'Stock Heatmaps',
    description: 'Visualize the stock market performance at a glance. See which sectors are leading or lagging.',
    icon: '🟩',
    isNew: false
  },
  {
    id: 'calendar',
    title: 'Economic Calendar',
    description: 'Stay ahead of the market with real-time tracking of global economic events and indicators.',
    icon: '📅',
    isNew: false
  },
  {
    id: 'pinescript',
    title: 'Pine Script™',
    description: 'Create custom indicators and trading strategies with our lightweight scripting language.',
    icon: '💻',
    isNew: false
  }
];

const ProductsPage = () => {
  return (
    <div className="products-page">
      <Header />
      <div className="products-content">
        <div className="products-header">
          <h1>Our Products</h1>
          <p>Explore our suite of professional trading tools designed to help you analyze markets and make better decisions.</p>
        </div>
        
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              {product.isNew && <span className="product-badge">New</span>}
              <div className="product-icon">{product.icon}</div>
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <div className="product-action">
                Learn more <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;

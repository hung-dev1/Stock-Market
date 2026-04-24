import React from 'react';
import Header from '../components/Header';
import './MarketsPage.css'; // Reusing some base styles if needed, or just inline styles

const ProductsPage = () => {
  return (
    <div className="markets-page">
      <Header />
      <div className="markets-content-wrapper" style={{ justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 64px)', display: 'flex' }}>
        <h1>Products Page</h1>
      </div>
    </div>
  );
};

export default ProductsPage;

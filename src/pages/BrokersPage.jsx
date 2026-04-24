import React from 'react';
import Header from '../components/Header';

const BrokersPage = () => {
  return (
    <div className="markets-page">
      <Header />
      <div className="markets-content-wrapper" style={{ justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 64px)', display: 'flex' }}>
        <h1>Brokers Page</h1>
      </div>
    </div>
  );
};

export default BrokersPage;

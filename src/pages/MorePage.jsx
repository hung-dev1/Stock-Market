import React from 'react';
import Header from '../components/Header';

const MorePage = () => {
  return (
    <div className="markets-page">
      <Header />
      <div className="markets-content-wrapper" style={{ justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 64px)', display: 'flex' }}>
        <h1>More Page</h1>
      </div>
    </div>
  );
};

export default MorePage;

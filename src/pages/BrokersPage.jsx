import React from 'react';
import Header from '../components/Header';
import './BrokersPage.css';

const brokers = [
  {
    id: 1,
    name: 'OANDA',
    logo: 'O',
    tags: ['Forex', 'CFDs'],
    rating: 4.8,
    reviews: 12450,
    minDeposit: '$0',
    fees: 'Low',
    platforms: 'MT4, Web'
  },
  {
    id: 2,
    name: 'Interactive Brokers',
    logo: 'IB',
    tags: ['Stocks', 'Options', 'Futures'],
    rating: 4.9,
    reviews: 25300,
    minDeposit: '$0',
    fees: 'Very Low',
    platforms: 'TWS, Web, Mobile'
  },
  {
    id: 3,
    name: 'Pepperstone',
    logo: 'P',
    tags: ['Forex', 'Crypto', 'Commodities'],
    rating: 4.7,
    reviews: 8900,
    minDeposit: '$200',
    fees: 'Low',
    platforms: 'MT4, MT5, cTrader'
  },
  {
    id: 4,
    name: 'TradeStation',
    logo: 'TS',
    tags: ['Stocks', 'Crypto', 'Futures'],
    rating: 4.6,
    reviews: 15200,
    minDeposit: '$0',
    fees: 'Medium',
    platforms: 'Desktop, Web'
  }
];

const BrokersPage = () => {
  return (
    <div className="brokers-page">
      <Header />
      <div className="brokers-content">
        <div className="brokers-header">
          <h1>Supported Brokers</h1>
          <p>Connect your brokerage account to trade directly from our charts. We partner with industry-leading brokers to provide you with the best execution and lowest fees.</p>
        </div>

        <div className="brokers-list">
          {brokers.map((broker) => (
            <div key={broker.id} className="broker-card">
              <div className="broker-main-info">
                <div className="broker-logo">{broker.logo}</div>
                <div className="broker-details">
                  <h2>{broker.name}</h2>
                  <div className="broker-tags">
                    {broker.tags.map(tag => (
                      <span key={tag} className="broker-tag">{tag}</span>
                    ))}
                  </div>
                  <div className="broker-rating">
                    ★★★★★ <span>{broker.rating} ({broker.reviews} reviews)</span>
                  </div>
                </div>
              </div>
              
              <div className="broker-stats">
                <div className="stat-item">
                  <span className="stat-label">Min. Deposit</span>
                  <span className="stat-value">{broker.minDeposit}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Fees</span>
                  <span className="stat-value">{broker.fees}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Platforms</span>
                  <span className="stat-value">{broker.platforms}</span>
                </div>
              </div>

              <div className="broker-action">
                <button className="trade-btn">Connect & Trade</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrokersPage;

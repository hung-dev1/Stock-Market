import React from 'react';
import Header from '../components/Header';
import './NewsPage.css';

const recentNews = [
  {
    id: 1,
    tag: 'STOCKS',
    title: 'S&P 500 hits new all-time high as tech rally continues',
    time: '2 hours ago',
    source: 'MarketWatch'
  },
  {
    id: 2,
    tag: 'CRYPTO',
    title: 'Ethereum ETF approval odds increase according to Bloomberg analysts',
    time: '4 hours ago',
    source: 'CoinDesk'
  },
  {
    id: 3,
    tag: 'ECONOMY',
    title: 'CPI data comes in cooler than expected, markets react positively',
    time: '6 hours ago',
    source: 'Reuters'
  },
  {
    id: 4,
    tag: 'FOREX',
    title: 'Yen weakens past 150 per dollar despite intervention warnings',
    time: '8 hours ago',
    source: 'Bloomberg'
  }
];

const liveUpdates = [
  { id: 1, time: '14:30', text: 'US Initial Jobless Claims: 212K vs 215K expected' },
  { id: 2, time: '14:00', text: 'ECB keeps interest rates unchanged at 4.0%' },
  { id: 3, time: '13:15', text: 'Tesla announces 10% workforce reduction globally' },
  { id: 4, time: '11:45', text: 'Gold futures surpass $2,400 an ounce' },
  { id: 5, time: '09:30', text: 'US Markets open higher, Dow Jones up 150 points' }
];

const NewsPage = () => {
  return (
    <div className="news-page">
      <Header />
      <div className="news-content">
        <div className="news-header">
          <h1>Market News</h1>
          <div className="news-categories">
            <button className="category-btn active">All</button>
            <button className="category-btn">Stocks</button>
            <button className="category-btn">Crypto</button>
            <button className="category-btn">Forex</button>
            <button className="category-btn">Economy</button>
          </div>
        </div>

        <div className="news-grid">
          <div className="main-news-section">
            <div className="featured-news">
              <div className="featured-image">
                BREAKING NEWS
              </div>
              <div className="featured-content">
                <span className="news-tag">Federal Reserve</span>
                <h2>Fed Chair Powell signals potential rate cuts later this year if inflation continues to cool</h2>
                <p>During his testimony before Congress, Jerome Powell indicated that the central bank might begin lowering borrowing costs if economic data continues to show inflation moving sustainably toward the 2% target. However, he emphasized that they are not in a rush to cut rates prematurely.</p>
                <div className="news-meta">
                  <span>1 hour ago</span> • <span>Financial Times</span>
                </div>
              </div>
            </div>

            <div className="news-list">
              {recentNews.map(news => (
                <div key={news.id} className="news-item">
                  <div className="news-item-img"></div>
                  <div className="news-item-content">
                    <span className="news-tag" style={{fontSize: '0.75rem', marginBottom: '5px'}}>{news.tag}</span>
                    <h3>{news.title}</h3>
                    <div className="news-meta">
                      <span>{news.time}</span> • <span>{news.source}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-news">
            <div className="market-updates">
              <h3>Live Market Updates</h3>
              <div className="updates-list">
                {liveUpdates.map(update => (
                  <div key={update.id} className="update-item">
                    <div className="update-time">{update.time} ET</div>
                    <div className="update-text">{update.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;

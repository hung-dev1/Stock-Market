import React from 'react';
import Header from '../components/Header';
import './CommunityPage.css';

const ideas = [
  {
    id: 1,
    author: 'CryptoWhale',
    authorInitials: 'CW',
    time: '2 hours ago',
    title: 'Bitcoin heading to $100k? A technical perspective',
    preview: 'Looking at the weekly chart, BTC has formed a massive cup and handle pattern. The breakout above the resistance line suggests strong bullish momentum. RSI is not yet overbought on higher timeframes...',
    tags: ['BTCUSD', 'CRYPTO', 'LONG'],
    likes: 1245,
    comments: 342,
    views: '15.2K'
  },
  {
    id: 2,
    author: 'TechTrader',
    authorInitials: 'TT',
    time: '5 hours ago',
    title: 'NVDA earnings preview: Is it priced in?',
    preview: 'Nvidia is set to report earnings next week. Given the massive run-up in the stock price, expectations are sky-high. Implied volatility suggests a move of at least 8% in either direction...',
    tags: ['NVDA', 'STOCKS', 'EARNINGS'],
    likes: 892,
    comments: 156,
    views: '10.5K'
  },
  {
    id: 3,
    author: 'ForexMaster',
    authorInitials: 'FM',
    time: '1 day ago',
    title: 'EURUSD short setup - Bearish divergence',
    preview: 'We can observe a clear bearish divergence on the 4H chart for EURUSD. The MACD histogram is making lower highs while the price makes higher highs. Looking for a short entry near 1.0950...',
    tags: ['EURUSD', 'FOREX', 'SHORT'],
    likes: 563,
    comments: 89,
    views: '8.1K'
  }
];

const trendingTopics = [
  { rank: 1, name: 'Bitcoin Halving', posts: '12.5K posts' },
  { rank: 2, name: 'Tech Earnings', posts: '8.2K posts' },
  { rank: 3, name: 'Fed Rate Cut', posts: '5.1K posts' },
  { rank: 4, name: 'Gold Breakout', posts: '4.8K posts' },
  { rank: 5, name: 'AI Stocks', posts: '4.2K posts' }
];

const CommunityPage = () => {
  return (
    <div className="community-page">
      <Header />
      <div className="community-content">
        <div className="community-header">
          <h1>Community Ideas</h1>
          <p>Discover trading ideas, educational posts, and market analysis from top traders around the world.</p>
        </div>
        
        <div className="community-grid">
          <div className="ideas-section">
            {ideas.map((idea) => (
              <div key={idea.id} className="idea-card">
                <div className="idea-header">
                  <div className="avatar">{idea.authorInitials}</div>
                  <div className="author-info">
                    <h4>{idea.author}</h4>
                    <span>{idea.time}</span>
                  </div>
                </div>
                <div className="idea-content">
                  <h3>{idea.title}</h3>
                  <p>{idea.preview}</p>
                </div>
                <div className="idea-tags">
                  {idea.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="idea-footer">
                  <div className="footer-stats">
                    <span className="stat">👍 {idea.likes}</span>
                    <span className="stat">💬 {idea.comments}</span>
                  </div>
                  <div className="footer-views">
                    👁️ {idea.views} Views
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="sidebar">
            <div className="sidebar-widget">
              <h3>Trending Topics</h3>
              <div className="trending-list">
                {trendingTopics.map(topic => (
                  <div key={topic.rank} className="trending-item">
                    <div className="trending-rank">#{topic.rank}</div>
                    <div>
                      <div className="trending-name">{topic.name}</div>
                      <div className="trending-posts">{topic.posts}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="sidebar-widget">
              <h3>Top Authors</h3>
              <div className="trending-list">
                <div className="trending-item">
                  <div className="avatar" style={{width: '35px', height: '35px', fontSize: '0.9rem'}}>CW</div>
                  <div>
                    <div className="trending-name">CryptoWhale</div>
                    <div className="trending-posts">250K Followers</div>
                  </div>
                </div>
                <div className="trending-item">
                  <div className="avatar" style={{width: '35px', height: '35px', fontSize: '0.9rem', background: 'linear-gradient(135deg, #f78166, #da3633)'}}>TT</div>
                  <div>
                    <div className="trending-name">TechTrader</div>
                    <div className="trending-posts">185K Followers</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityPage;

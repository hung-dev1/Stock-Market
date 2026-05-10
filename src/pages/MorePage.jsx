import React from 'react';
import Header from '../components/Header';
import './MorePage.css';

const reviews = [
  {
    id: 1,
    name: 'Michael Chen',
    role: 'Day Trader',
    avatar: 'MC',
    avatarColor: 'linear-gradient(135deg, #1f6feb, #58a6ff)',
    rating: 5,
    text: 'This platform has completely transformed how I analyze the markets. The supercharts are incredibly responsive, and the built-in screener saves me hours of work every day. Highly recommended for serious traders.'
  },
  {
    id: 2,
    name: 'Sarah Williams',
    role: 'Swing Trader',
    avatar: 'SW',
    avatarColor: 'linear-gradient(135deg, #d29922, #e3b341)',
    rating: 5,
    text: 'I love the community aspect. Being able to share ideas and see what other top traders are looking at is invaluable. The real-time news feed is also faster than most premium services I\'ve used.'
  },
  {
    id: 3,
    name: 'David Rodriguez',
    role: 'Crypto Enthusiast',
    avatar: 'DR',
    avatarColor: 'linear-gradient(135deg, #238636, #2ea043)',
    rating: 4,
    text: 'The crypto screener and heatmaps are fantastic. I can instantly spot where the money is flowing across hundreds of altcoins. The interface is clean and doesn\'t clutter my screen with unnecessary noise.'
  },
  {
    id: 4,
    name: 'Emily Johnson',
    role: 'Long-term Investor',
    avatar: 'EJ',
    avatarColor: 'linear-gradient(135deg, #f85149, #ff7b72)',
    rating: 5,
    text: 'As someone who focuses on fundamentals, the earnings calendar and economic data tools are perfectly integrated. Having everything in one place alongside the technical charts makes my research process seamless.'
  }
];

const MorePage = () => {
  return (
    <div className="more-page">
      <Header />
      <div className="more-content">
        <div className="more-header">
          <h1>What Our Users Say</h1>
          <p>Join millions of traders and investors who trust our platform to make better financial decisions every day.</p>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-rating">
                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
              </div>
              <p className="review-text">{review.text}</p>
              <div className="reviewer-info">
                <div className="reviewer-avatar" style={{ background: review.avatarColor }}>
                  {review.avatar}
                </div>
                <div className="reviewer-details">
                  <h4>{review.name}</h4>
                  <span>{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="stats-section">
          <div className="stat-box">
            <div className="stat-number">50M+</div>
            <div className="stat-label">Active Users</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">30M+</div>
            <div className="stat-label">Trading Ideas</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">100+</div>
            <div className="stat-label">Global Markets</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">99.9%</div>
            <div className="stat-label">Uptime</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MorePage;

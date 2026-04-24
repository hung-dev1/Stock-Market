import React from 'react';
import { ResponsiveContainer, LineChart, Line } from 'recharts';
import './MarketOverview.css';

const MOCK_DATA = {
  positive: Array.from({ length: 20 }, (_, i) => ({ value: 100 + Math.random() * 20 + i })),
  negative: Array.from({ length: 20 }, (_, i) => ({ value: 100 - Math.random() * 20 - i })),
};

const MarketCard = ({ title, value, change, changePercent, isPositive }) => {
  const chartData = isPositive ? MOCK_DATA.positive : MOCK_DATA.negative;
  const color = isPositive ? 'var(--color-green)' : 'var(--color-red)';

  return (
    <div className="market-card">
      <div className="card-info">
        <h3>{title}</h3>
        <p className="card-value">{value}</p>
        <p className={`card-change ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? '+' : ''}{change} ({isPositive ? '+' : ''}{changePercent}%)
        </p>
      </div>
      <div className="card-chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke={color} 
              strokeWidth={2} 
              dot={false}
              isAnimationActive={false} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const MarketOverview = () => {
  const markets = [
    { title: 'S&P 500', value: '4,514.02', change: '18.13', changePercent: '0.40', isPositive: true },
    { title: 'Nasdaq 100', value: '15,312.55', change: '54.21', changePercent: '0.36', isPositive: true },
    { title: 'US 30', value: '34,510.12', change: '-42.30', changePercent: '-0.12', isPositive: false },
    { title: 'Bitcoin', value: '26,450.00', change: '120.50', changePercent: '0.46', isPositive: true },
    { title: 'Gold', value: '1,920.30', change: '-5.40', changePercent: '-0.28', isPositive: false },
    { title: 'Crude Oil', value: '87.51', change: '0.64', changePercent: '0.74', isPositive: true },
  ];

  return (
    <div className="market-overview-container">
      <div className="market-cards-scroll">
        {markets.map((market, index) => (
          <MarketCard key={index} {...market} />
        ))}
      </div>
    </div>
  );
};

export default MarketOverview;

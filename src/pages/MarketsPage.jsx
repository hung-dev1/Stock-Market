import React, { useState } from 'react';
import Header from '../components/Header';
import MarketOverview from '../components/MarketOverview';
import MarketTabs from '../components/MarketTabs';
import DataTable from '../components/DataTable';
import './MarketsPage.css';

const STOCKS_DATA = [
  { icon: 'https://s3-symbol-logo.tradingview.com/apple--big.svg', symbol: 'AAPL', desc: 'Apple Inc.', last: '178.25', chgPercent: '1.25', chg: '2.20', rating: 'Strong Buy', vol: '54.2M', mktCap: '2.78T' },
  { icon: 'https://s3-symbol-logo.tradingview.com/microsoft--big.svg', symbol: 'MSFT', desc: 'Microsoft Corp.', last: '335.02', chgPercent: '0.85', chg: '2.84', rating: 'Buy', vol: '22.1M', mktCap: '2.49T' },
  { icon: 'https://s3-symbol-logo.tradingview.com/alphabet--big.svg', symbol: 'GOOGL', desc: 'Alphabet Inc.', last: '136.80', chgPercent: '-0.45', chg: '-0.62', rating: 'Neutral', vol: '18.4M', mktCap: '1.72T' },
  { icon: 'https://s3-symbol-logo.tradingview.com/amazon--big.svg', symbol: 'AMZN', desc: 'Amazon.com', last: '142.22', chgPercent: '2.10', chg: '2.92', rating: 'Buy', vol: '45.8M', mktCap: '1.47T' },
  { icon: 'https://s3-symbol-logo.tradingview.com/nvidia--big.svg', symbol: 'NVDA', desc: 'NVIDIA Corp.', last: '435.06', chgPercent: '3.42', chg: '14.38', rating: 'Strong Buy', vol: '38.5M', mktCap: '1.07T' },
  { icon: 'https://s3-symbol-logo.tradingview.com/tesla--big.svg', symbol: 'TSLA', desc: 'Tesla, Inc.', last: '250.22', chgPercent: '-1.50', chg: '-3.81', rating: 'Sell', vol: '112.4M', mktCap: '794B' },
  { icon: 'https://s3-symbol-logo.tradingview.com/meta-platforms--big.svg', symbol: 'META', desc: 'Meta Platforms', last: '312.45', chgPercent: '0.65', chg: '2.01', rating: 'Buy', vol: '15.2M', mktCap: '803B' },
];

const CRYPTO_DATA = [
  { icon: 'https://s3-symbol-logo.tradingview.com/crypto/XTVCBTC.svg', symbol: 'BTCUSD', desc: 'Bitcoin', last: '64500.00', chgPercent: '2.45', chg: '1540.00', rating: 'Buy', vol: '45.2B', mktCap: '1.2T' },
  { icon: 'https://s3-symbol-logo.tradingview.com/crypto/XTVCETH.svg', symbol: 'ETHUSD', desc: 'Ethereum', last: '3450.20', chgPercent: '1.80', chg: '60.50', rating: 'Buy', vol: '18.4B', mktCap: '415B' },
  { icon: 'https://s3-symbol-logo.tradingview.com/crypto/XTVCUSDT.svg', symbol: 'USDTUSD', desc: 'Tether', last: '1.00', chgPercent: '0.00', chg: '0.00', rating: 'Neutral', vol: '35.1B', mktCap: '103B' },
  { icon: 'https://s3-symbol-logo.tradingview.com/crypto/XTVCBNB.svg', symbol: 'BNBUSD', desc: 'Binance Coin', last: '580.45', chgPercent: '4.20', chg: '23.40', rating: 'Strong Buy', vol: '2.1B', mktCap: '89B' },
  { icon: 'https://s3-symbol-logo.tradingview.com/crypto/XTVCSOL.svg', symbol: 'SOLUSD', desc: 'Solana', last: '145.60', chgPercent: '8.40', chg: '11.30', rating: 'Strong Buy', vol: '5.4B', mktCap: '65B' },
];

const FOREX_DATA = [
  { icon: 'https://s3-symbol-logo.tradingview.com/country/EU--big.svg', symbol: 'EURUSD', desc: 'Euro / US Dollar', last: '1.0845', chgPercent: '-0.15', chg: '-0.0016', rating: 'Sell', vol: '124.5K', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/country/GB--big.svg', symbol: 'GBPUSD', desc: 'British Pound / US Dollar', last: '1.2630', chgPercent: '0.25', chg: '0.0031', rating: 'Neutral', vol: '89.2K', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/country/JP--big.svg', symbol: 'USDJPY', desc: 'US Dollar / Japanese Yen', last: '150.45', chgPercent: '0.40', chg: '0.60', rating: 'Strong Buy', vol: '105.3K', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/country/CH--big.svg', symbol: 'USDCHF', desc: 'US Dollar / Swiss Franc', last: '0.8840', chgPercent: '-0.10', chg: '-0.0009', rating: 'Neutral', vol: '45.1K', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/country/AU--big.svg', symbol: 'AUDUSD', desc: 'Australian Dollar / US Dollar', last: '0.6520', chgPercent: '-0.35', chg: '-0.0023', rating: 'Sell', vol: '67.8K', mktCap: '—' },
];

const FUTURES_DATA = [
  { icon: 'https://s3-symbol-logo.tradingview.com/indices/sp-500--big.svg', symbol: 'ES1!', desc: 'S&P 500 E-mini', last: '5120.50', chgPercent: '0.45', chg: '23.00', rating: 'Buy', vol: '1.2M', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/indices/nasdaq-100--big.svg', symbol: 'NQ1!', desc: 'Nasdaq 100 E-mini', last: '18050.25', chgPercent: '0.65', chg: '115.50', rating: 'Buy', vol: '850K', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/indices/dow-30--big.svg', symbol: 'YM1!', desc: 'Dow Jones E-mini', last: '39100.00', chgPercent: '0.15', chg: '58.00', rating: 'Neutral', vol: '420K', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/commodities/gold--big.svg', symbol: 'GC1!', desc: 'Gold', last: '2045.30', chgPercent: '0.20', chg: '4.10', rating: 'Buy', vol: '250K', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/commodities/crude-oil--big.svg', symbol: 'CL1!', desc: 'Crude Oil WTI', last: '78.45', chgPercent: '-1.20', chg: '-0.95', rating: 'Sell', vol: '380K', mktCap: '—' },
];

const INDICES_DATA = [
  { icon: 'https://s3-symbol-logo.tradingview.com/indices/sp-500--big.svg', symbol: 'SPX', desc: 'S&P 500 Index', last: '5100.25', chgPercent: '0.40', chg: '20.15', rating: 'Buy', vol: '2.1B', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/indices/nasdaq-100--big.svg', symbol: 'NDX', desc: 'Nasdaq 100 Index', last: '17950.80', chgPercent: '0.60', chg: '105.20', rating: 'Buy', vol: '1.5B', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/indices/dow-30--big.svg', symbol: 'DJI', desc: 'Dow Jones Industrial Average', last: '39050.50', chgPercent: '0.10', chg: '40.20', rating: 'Neutral', vol: '350M', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/country/GB--big.svg', symbol: 'UKX', desc: 'FTSE 100', last: '7650.40', chgPercent: '-0.20', chg: '-15.30', rating: 'Neutral', vol: '420M', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/country/DE--big.svg', symbol: 'DAX', desc: 'DAX Performance-Index', last: '17450.60', chgPercent: '0.35', chg: '60.40', rating: 'Buy', vol: '85M', mktCap: '—' },
];

const BONDS_DATA = [
  { icon: 'https://s3-symbol-logo.tradingview.com/country/US--big.svg', symbol: 'US10Y', desc: 'US 10 Year Treasury Note', last: '4.250', chgPercent: '1.20', chg: '0.050', rating: 'Sell', vol: '—', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/country/US--big.svg', symbol: 'US02Y', desc: 'US 2 Year Treasury Note', last: '4.650', chgPercent: '0.80', chg: '0.035', rating: 'Sell', vol: '—', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/country/DE--big.svg', symbol: 'DE10Y', desc: 'Germany 10 Year Government Bond', last: '2.450', chgPercent: '-0.50', chg: '-0.012', rating: 'Neutral', vol: '—', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/country/GB--big.svg', symbol: 'GB10Y', desc: 'UK 10 Year Gilt', last: '4.100', chgPercent: '0.25', chg: '0.010', rating: 'Neutral', vol: '—', mktCap: '—' },
  { icon: 'https://s3-symbol-logo.tradingview.com/country/JP--big.svg', symbol: 'JP10Y', desc: 'Japan 10 Year Government Bond', last: '0.720', chgPercent: '1.50', chg: '0.011', rating: 'Buy', vol: '—', mktCap: '—' },
];

const MarketsPage = () => {
  const [activeCategory, setActiveCategory] = useState('Stocks');
  const categories = ['Indices', 'Stocks', 'Crypto', 'Forex', 'Futures', 'Bonds'];

  const getTableData = () => {
    switch (activeCategory) {
      case 'Stocks': return STOCKS_DATA;
      case 'Crypto': return CRYPTO_DATA;
      case 'Forex': return FOREX_DATA;
      case 'Futures': return FUTURES_DATA;
      case 'Indices': return INDICES_DATA;
      case 'Bonds': return BONDS_DATA;
      default: return STOCKS_DATA;
    }
  };

  return (
    <div className="markets-page">
      <Header />
      <div className="markets-content-wrapper">
        <div className="markets-main-content">
          <section className="markets-header-section">
            <h1 className="markets-page-title">Markets Today</h1>
            <p className="markets-page-subtitle">Market summary, prices, quotes, and charts.</p>
          </section>

          <MarketOverview />
          
          <div className="markets-data-section">
            <MarketTabs 
              categories={categories} 
              activeCategory={activeCategory} 
              onCategoryChange={setActiveCategory} 
            />
            <div className="markets-table-wrapper">
              <div className="table-header-info">
                <h2>Top Movers in {activeCategory}</h2>
                <button className="view-more-btn">See all</button>
              </div>
              <DataTable data={getTableData()} />
            </div>
          </div>
        </div>

        <aside className="markets-sidebar">
          <div className="sidebar-widget">
            <h3>Economic Calendar</h3>
            <div className="calendar-event">
              <div className="event-time">14:30</div>
              <div className="event-details">
                <div className="event-name">Core CPI (MoM) (Aug)</div>
                <div className="event-actual-forecast">Actual: 0.3% | Forecast: 0.2%</div>
                <div className="event-impact high">High Impact</div>
              </div>
            </div>
            <div className="calendar-event">
              <div className="event-time">14:30</div>
              <div className="event-details">
                <div className="event-name">Initial Jobless Claims</div>
                <div className="event-actual-forecast">Actual: 220K | Forecast: 225K</div>
                <div className="event-impact medium">Medium Impact</div>
              </div>
            </div>
          </div>
          
          <div className="sidebar-widget">
            <h3>Trending News</h3>
            <ul className="news-list">
              <li>Yields hit fresh highs as Fed rate path becomes clearer.</li>
              <li>Tech stocks rally on strong AI chips demand.</li>
              <li>Oil prices retreat slightly after hitting $90 per barrel.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default MarketsPage;

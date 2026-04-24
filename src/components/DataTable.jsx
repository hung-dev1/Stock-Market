import React from 'react';
import './DataTable.css';

const DataTable = ({ data }) => {
  return (
    <div className="data-table-container">
      <table className="tv-data-table">
        <thead>
          <tr>
            <th className="align-left">Ticker</th>
            <th className="align-right">Last</th>
            <th className="align-right">Chg %</th>
            <th className="align-right">Chg</th>
            <th className="align-right">Rating</th>
            <th className="align-right">Vol</th>
            <th className="align-right">Mkt Cap</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => {
            const isPositive = parseFloat(row.chgPercent) >= 0;
            const chgClass = isPositive ? 'positive' : 'negative';
            
            return (
              <tr key={idx}>
                <td className="align-left">
                  <div className="ticker-cell">
                    <img src={row.icon} alt="" className="ticker-icon" />
                    <div>
                      <div className="ticker-symbol">{row.symbol}</div>
                      <div className="ticker-desc">{row.desc}</div>
                    </div>
                  </div>
                </td>
                <td className="align-right font-medium">{row.last}</td>
                <td className="align-right">
                  <span className={`chg-pill ${chgClass}`}>
                    {isPositive ? '+' : ''}{row.chgPercent}%
                  </span>
                </td>
                <td className={`align-right ${chgClass}`}>
                  {isPositive ? '+' : ''}{row.chg}
                </td>
                <td className="align-right">
                  <span className={`rating-pill ${row.rating.toLowerCase().replace(' ', '-')}`}>
                    {row.rating}
                  </span>
                </td>
                <td className="align-right">{row.vol}</td>
                <td className="align-right">{row.mktCap}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;

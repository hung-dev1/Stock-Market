import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Search, Menu, User, Bell, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="tv-header">
      <div className="tv-header-left">
        <button className="tv-icon-button menu-icon-btn" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div className="tv-logo" onClick={() => navigate('/markets')}>
          <svg width="36" height="26" viewBox="0 0 36 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 22L20.5 7H27L20.5 22H14Z" fill="currentColor"/>
            <path d="M11 22L17.5 7H24L17.5 22H11Z" fill="currentColor" fillOpacity="0.5"/>
            <path d="M8 22L14.5 7H21L14.5 22H8Z" fill="currentColor" fillOpacity="0.2"/>
            <circle cx="28" cy="7" r="3" fill="currentColor"/>
          </svg>
          <span className="tv-logo-text">TradingView</span>
        </div>
        
        <nav className="tv-nav-links">
          <NavLink to="/products" className={({isActive}) => `tv-nav-item ${isActive ? 'active' : ''}`}>Products</NavLink>
          <NavLink to="/community" className={({isActive}) => `tv-nav-item ${isActive ? 'active' : ''}`}>Community</NavLink>
          <NavLink to="/markets" className={({isActive}) => `tv-nav-item ${isActive ? 'active' : ''}`}>Markets</NavLink>
          <NavLink to="/news" className={({isActive}) => `tv-nav-item ${isActive ? 'active' : ''}`}>News</NavLink>
          <NavLink to="/brokers" className={({isActive}) => `tv-nav-item ${isActive ? 'active' : ''}`}>Brokers</NavLink>
          <NavLink to="/more" className={({isActive}) => `tv-nav-item ${isActive ? 'active' : ''}`}>More</NavLink>
        </nav>
      </div>

      <div className="tv-header-right">
        <div className="tv-search-bar">
          <Search size={18} className="search-icon" />
          <span>Search</span>
          <div className="search-shortcut">Ctrl+K</div>
        </div>
        <button className="tv-icon-button">
          <Bell size={20} />
        </button>
        <button className="tv-icon-button" onClick={() => navigate('/profile')}>
          <User size={20} />
        </button>
        <button className="login-btn" onClick={() => navigate('/login')}>Log in</button>
        <button className="signup-btn" onClick={() => navigate('/signup')}>Get started</button>
      </div>

      {isMobileMenuOpen && (
        <div className="tv-mobile-menu">
          <nav className="tv-mobile-nav-links">
            <NavLink to="/products" onClick={closeMobileMenu} className={({isActive}) => `tv-mobile-nav-item ${isActive ? 'active' : ''}`}>Products</NavLink>
            <NavLink to="/community" onClick={closeMobileMenu} className={({isActive}) => `tv-mobile-nav-item ${isActive ? 'active' : ''}`}>Community</NavLink>
            <NavLink to="/markets" onClick={closeMobileMenu} className={({isActive}) => `tv-mobile-nav-item ${isActive ? 'active' : ''}`}>Markets</NavLink>
            <NavLink to="/news" onClick={closeMobileMenu} className={({isActive}) => `tv-mobile-nav-item ${isActive ? 'active' : ''}`}>News</NavLink>
            <NavLink to="/brokers" onClick={closeMobileMenu} className={({isActive}) => `tv-mobile-nav-item ${isActive ? 'active' : ''}`}>Brokers</NavLink>
            <NavLink to="/more" onClick={closeMobileMenu} className={({isActive}) => `tv-mobile-nav-item ${isActive ? 'active' : ''}`}>More</NavLink>
          </nav>
          <div className="tv-mobile-auth">
            <button className="login-btn-mobile" onClick={() => { navigate('/login'); closeMobileMenu(); }}>Log in</button>
            <button className="signup-btn-mobile" onClick={() => { navigate('/signup'); closeMobileMenu(); }}>Get started</button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

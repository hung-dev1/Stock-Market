import React, { useState } from 'react';
import { Camera, Settings, CreditCard, Shield, Activity, Edit3 } from 'lucide-react';
import Header from '../components/Header';
import './UserProfilePage.css';

const UserProfilePage = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  
  const [profileData, setProfileData] = useState({
    name: 'Alex Trader',
    handle: '@alextrader_pro',
    email: 'alex.trader@example.com',
    phone: '+1 (555) 123-4567',
    location: 'New York, USA',
    joined: 'October 2023',
    followers: '12.5k',
    following: '342'
  });
  
  const [editData, setEditData] = useState({...profileData});

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
  };

  return (
    <div className="profile-page-container">
      <Header />
      
      <div className="profile-content-wrapper">
        <div className="profile-sidebar">
          <div className="user-identity-card">
            <div className="avatar-container">
              <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80" 
                alt="User Avatar" 
                className="user-avatar-large"
              />
              <button className="edit-avatar-btn">
                <Camera size={16} />
              </button>
            </div>
            <h2 className="user-name">
              {isEditing ? (
                <input 
                  type="text" 
                  value={editData.name} 
                  onChange={(e) => setEditData({...editData, name: e.target.value})}
                  className="edit-input"
                  style={{ fontSize: '22px', fontWeight: '700', textAlign: 'center' }}
                />
              ) : profileData.name}
            </h2>
            <p className="user-handle">
              {isEditing ? (
                <input 
                  type="text" 
                  value={editData.handle} 
                  onChange={(e) => setEditData({...editData, handle: e.target.value})}
                  className="edit-input"
                  style={{ fontSize: '14px', textAlign: 'center' }}
                />
              ) : profileData.handle}
            </p>
            <div className="membership-badge pro-badge">Pro+ Member</div>
            
            <div className="user-stats">
              <div className="stat-item">
                <span className="stat-value">{profileData.followers}</span>
                <span className="stat-label">Followers</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-value">{profileData.following}</span>
                <span className="stat-label">Following</span>
              </div>
            </div>
          </div>

          <nav className="profile-nav-menu">
            <button 
              className={`nav-menu-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <Activity size={18} />
              <span>Overview</span>
            </button>
            <button 
              className={`nav-menu-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <Settings size={18} />
              <span>Profile Settings</span>
            </button>
            <button 
              className={`nav-menu-item ${activeTab === 'billing' ? 'active' : ''}`}
              onClick={() => setActiveTab('billing')}
            >
              <CreditCard size={18} />
              <span>Billing & Plans</span>
            </button>
            <button 
              className={`nav-menu-item ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <Shield size={18} />
              <span>Security</span>
            </button>
          </nav>
        </div>

        <div className="profile-main-content">
          {activeTab === 'overview' && (
             <div className="tab-pane fade-in">
                <div className="content-header">
                  <h3>Profile Overview</h3>
                  {isEditing ? (
                    <div style={{display: 'flex', gap: '8px'}}>
                      <button className="edit-profile-btn" onClick={() => { setIsEditing(false); setEditData(profileData); }}>Cancel</button>
                      <button className="tv-btn tv-btn-primary" style={{padding: '8px 16px', borderRadius: '6px', fontSize: '14px', fontWeight: '500'}} onClick={handleSave}>Save Changes</button>
                    </div>
                  ) : (
                    <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>
                      <Edit3 size={16} /> Edit Profile
                    </button>
                  )}
                </div>

                <div className="overview-grid">
                  <div className="info-card">
                    <h4>Personal Information</h4>
                    <div className="info-list">
                      <div className="info-row">
                        <span className="info-label">Email address</span>
                        {isEditing ? (
                          <input type="email" value={editData.email} onChange={(e) => setEditData({...editData, email: e.target.value})} className="edit-input-sm" />
                        ) : (
                          <span className="info-val">{profileData.email}</span>
                        )}
                      </div>
                      <div className="info-row">
                        <span className="info-label">Phone number</span>
                        {isEditing ? (
                          <input type="text" value={editData.phone} onChange={(e) => setEditData({...editData, phone: e.target.value})} className="edit-input-sm" />
                        ) : (
                          <span className="info-val">{profileData.phone}</span>
                        )}
                      </div>
                      <div className="info-row">
                        <span className="info-label">Location</span>
                        {isEditing ? (
                          <input type="text" value={editData.location} onChange={(e) => setEditData({...editData, location: e.target.value})} className="edit-input-sm" />
                        ) : (
                          <span className="info-val">{profileData.location}</span>
                        )}
                      </div>
                      <div className="info-row">
                        <span className="info-label">Joined</span>
                        <span className="info-val">{profileData.joined}</span>
                      </div>
                    </div>
                  </div>

                  <div className="info-card glass-card trading-summary">
                    <h4>Trading Summary</h4>
                    <div className="summary-stats-grid">
                      <div className="summary-stat-box">
                        <span className="box-label">Success Rate</span>
                        <span className="box-value positive">68.4%</span>
                      </div>
                      <div className="summary-stat-box">
                        <span className="box-label">Total Trades</span>
                        <span className="box-value">1,245</span>
                      </div>
                      <div className="summary-stat-box">
                        <span className="box-label">Best Asset</span>
                        <span className="box-value text-blue">BTC/USD</span>
                      </div>
                      <div className="summary-stat-box">
                        <span className="box-label">Avg Return</span>
                        <span className="box-value positive">+4.2%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="recent-activity-section">
                  <h4>Recent Activity</h4>
                  <div className="activity-list">
                    <div className="activity-item">
                      <div className="activity-icon publish"></div>
                      <div className="activity-details">
                        <p>Published a new chart idea for <strong>NVDA</strong></p>
                        <span className="activity-time">2 hours ago</span>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-icon trade"></div>
                      <div className="activity-details">
                        <p>Closed a long position on <strong>AAPL</strong></p>
                        <span className="activity-time">Yesterday</span>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-icon comment"></div>
                      <div className="activity-details">
                        <p>Commented on Crypto Market Analysis</p>
                        <span className="activity-time">3 days ago</span>
                      </div>
                    </div>
                  </div>
                </div>
             </div>
          )}

          {activeTab !== 'overview' && (
            <div className="tab-pane fade-in empty-state">
              <div className="empty-icon-wrapper">
                {activeTab === 'settings' && <Settings size={48} />}
                {activeTab === 'billing' && <CreditCard size={48} />}
                {activeTab === 'security' && <Shield size={48} />}
              </div>
              <h3>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} settings</h3>
              <p>This section is under construction. Please check back later.</p>
              <button className="tv-btn tv-btn-primary" style={{marginTop: '16px'}} onClick={() => setActiveTab('overview')}>
                Return to Overview
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;

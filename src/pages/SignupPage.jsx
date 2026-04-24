import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, User, Mail, Lock } from 'lucide-react';
import './SignupPage.css';

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    // Simulate signup
    setTimeout(() => {
      navigate('/login');
    }, 600);
  };

  return (
    <div className="login-page-container">
      {/* Abstract Background Elements */}
      <div className="bg-blob blob-blue"></div>
      <div className="bg-blob blob-purple"></div>

      <div className="login-card-wrapper">
        <div className="login-card">
          <div className="login-header">
            <div className="tv-logo-large">
              <svg width="42" height="30" viewBox="0 0 36 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 22L20.5 7H27L20.5 22H14Z" fill="#2962FF"/>
                <path d="M11 22L17.5 7H24L17.5 22H11Z" fill="#2962FF" fillOpacity="0.5"/>
                <path d="M8 22L14.5 7H21L14.5 22H8Z" fill="#2962FF" fillOpacity="0.2"/>
                <circle cx="28" cy="7" r="3" fill="#2962FF"/>
              </svg>
            </div>
            <h2>Sign up for TradingView</h2>
            <p>Join the largest community of traders and investors</p>
          </div>

          <form className="login-form" onSubmit={handleSignup}>
            <div className="input-group">
              <div className="input-icon">
                <Mail size={18} />
              </div>
              <input 
                type="email" 
                placeholder="Email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="tv-input"
              />
            </div>

            <div className="input-group">
              <div className="input-icon">
                <Lock size={18} />
              </div>
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="tv-input"
              />
              <button 
                type="button" 
                className="eye-btn" 
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="input-group">
              <div className="input-icon">
                <Lock size={18} />
              </div>
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Confirm password" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="tv-input"
              />
            </div>

            <div className="login-actions">
              <label className="tv-checkbox-container">
                <input type="checkbox" required />
                <span className="tv-checkmark"></span>
                I agree to the Terms of Service and Privacy Policy
              </label>
            </div>

            <button type="submit" className="tv-btn tv-btn-primary tv-btn-large">
              Sign up
            </button>
          </form>

          <div className="social-login-divider">
            <span>Or sign up with</span>
          </div>

          <div className="social-login-options">
            <button className="social-btn">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" />
            </button>
            <button className="social-btn">
              <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple" className="invert-on-dark" />
            </button>
            <button className="social-btn">
              <svg viewBox="0 0 24 24" fill="#1877F2" width="24" height="24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </button>
          </div>

          <div className="login-footer">
            <p>Already have an account? <Link to="/login">Sign in</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;

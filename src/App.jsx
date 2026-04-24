import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MarketsPage from './pages/MarketsPage';
import LoginPage from './pages/LoginPage';
import UserProfilePage from './pages/UserProfilePage';
import ProductsPage from './pages/ProductsPage';
import CommunityPage from './pages/CommunityPage';
import NewsPage from './pages/NewsPage';
import BrokersPage from './pages/BrokersPage';
import MorePage from './pages/MorePage';
import SignupPage from './pages/SignupPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Navigate to="/markets" replace />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/markets" element={<MarketsPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/brokers" element={<BrokersPage />} />
          <Route path="/more" element={<MorePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/profile" element={<UserProfilePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

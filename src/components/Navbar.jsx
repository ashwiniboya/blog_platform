import React from 'react';
import { Video, Home, Search, PlusCircle, User, Bell } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ onUploadClick, activeTab = 'home', onTabChange }) => {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="brand-icon-container">
          <Video size={24} strokeWidth={2.5} />
        </div>
        <span className="brand-name brand-font">Vlog<span className="gradient-text">Stream</span></span>
      </div>

      <div className="nav-links">
        <button 
          className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => onTabChange && onTabChange('home')}
        >
          <Home size={20} />
          <span>Home</span>
        </button>
        <button 
          className={`nav-link ${activeTab === 'discover' ? 'active' : ''}`}
          onClick={() => onTabChange && onTabChange('discover')}
        >
          <Search size={20} />
          <span>Discover</span>
        </button>
      </div>

      <div className="nav-actions">
        <button onClick={onUploadClick} className="post-button">
          <PlusCircle size={20} strokeWidth={2.5} />
          <span>Post</span>
        </button>
        <button className="icon-button">
          <Bell size={24} />
        </button>
        <div className="profile-avatar">
          <img 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop" 
            alt="Profile" 
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

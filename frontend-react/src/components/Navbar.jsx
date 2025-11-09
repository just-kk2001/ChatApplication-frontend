import React from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

export const Navbar = ({ onLoginClick }) => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <span className="logo-icon">📱</span>
          <span className="logo-text">SocialHub</span>
        </div>

        <div className="nav-links">
          {user ? (
            <button className="user-btn" onClick={logout}>
              <span>{user.name}</span>
              <span>🚪</span>
            </button>
          ) : (
            <button className="login-btn" onClick={onLoginClick}>
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

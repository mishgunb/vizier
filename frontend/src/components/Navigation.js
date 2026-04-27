import React from 'react';

const Navigation = ({ currentPage, onNavigate, onLogout }) => {
  return (
    <nav className="nav">
      <div className="logo" onClick={() => onNavigate('search')}>
        <span className="logo-icon">
          <svg width="32" height="32" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="12" r="5.5" stroke="#F09630" strokeWidth="2.8"/>
            <path d="M24.5 28.5C24.5 23.8 27.9 20.5 32 20.5C36.1 20.5 39.5 23.8 39.5 28.5V31H24.5V28.5Z" stroke="#F09630" strokeWidth="2.8" fill="none"/>
            <circle cx="18" cy="38" r="5" stroke="#F09630" strokeWidth="2.8"/>
            <path d="M11 53C11 48.8 14 45.8 18 45.8C22 45.8 25 48.8 25 53V55H11V53Z" stroke="#F09630" strokeWidth="2.8" fill="none"/>
            <circle cx="46" cy="38" r="5" stroke="#F09630" strokeWidth="2.8"/>
            <path d="M39 53C39 48.8 42 45.8 46 45.8C50 45.8 53 48.8 53 53V55H39V53Z" stroke="#F09630" strokeWidth="2.8" fill="none"/>
          </svg>
        </span>
        <span className="logo-text">VIZIER</span>
      </div>
      <div className="nav-links">
        <a className={currentPage === 'search' ? 'active' : ''} onClick={() => onNavigate('search')}>Поиск</a>
        <a className={currentPage === 'documents' ? 'active' : ''} onClick={() => onNavigate('documents')}>База знаний</a>
      </div>
      <div className="user-info">
        <button className="logout-btn" onClick={onLogout}>Выйти</button>
        <div className="avatar">👤</div>
      </div>
    </nav>
  );
};

export default Navigation;
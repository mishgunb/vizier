import React, { useState, useEffect } from 'react';
import './App.css';
import Navigation from './components/Navigation';
import SearchPage from './components/SearchPage';
import DocumentsPage from './components/DocumentsPage';
import AuthPage from './components/AuthPage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [currentPage, setCurrentPage] = useState('search');

  useEffect(() => {
    const auth = localStorage.getItem('veasier_auth');
    if (auth === 'false') {
      setIsAuthenticated(false);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('veasier_auth', 'true');
    setCurrentPage('search');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.setItem('veasier_auth', 'false');
    setCurrentPage('search');
  };

  if (!isAuthenticated) {
    return <AuthPage onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <Navigation 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        onLogout={handleLogout}
      />
      {currentPage === 'search' && <SearchPage />}
      {currentPage === 'documents' && <DocumentsPage />}
    </div>
  );
}

export default App;
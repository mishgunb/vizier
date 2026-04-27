import React, { useState } from 'react';

const AuthPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password.trim()) {
      setError('Заполните все поля');
      return;
    }
    onLogin();
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">
          <svg width="48" height="48" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="12" r="5.5" stroke="#F09630" strokeWidth="2.8"/>
            <path d="M24.5 28.5C24.5 23.8 27.9 20.5 32 20.5C36.1 20.5 39.5 23.8 39.5 28.5V31H24.5V28.5Z" stroke="#F09630" strokeWidth="2.8" fill="none"/>
            <circle cx="18" cy="38" r="5" stroke="#F09630" strokeWidth="2.8"/>
            <path d="M11 53C11 48.8 14 45.8 18 45.8C22 45.8 25 48.8 25 53V55H11V53Z" stroke="#F09630" strokeWidth="2.8" fill="none"/>
            <circle cx="46" cy="38" r="5" stroke="#F09630" strokeWidth="2.8"/>
            <path d="M39 53C39 48.8 42 45.8 46 45.8C50 45.8 53 48.8 53 53V55H39V53Z" stroke="#F09630" strokeWidth="2.8" fill="none"/>
          </svg>
          <span className="auth-logo-text">VIZIER</span>
        </div>

        <h2 className="auth-title">{isLogin ? 'Вход в систему' : 'Регистрация'}</h2>
        
        {error && (
          <div style={{ color: '#E04040', textAlign: 'center', marginBottom: '16px', fontSize: '14px' }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              className="form-input"
              placeholder="Email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              className="form-input"
              placeholder="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="btn-orange">
            {isLogin ? 'Вход' : 'Зарегистрироваться'}
          </button>
          
          {isLogin && (
            <>
              <div className="auth-links">
                <a href="#">Забыли пароль?</a>
              </div>
              <div className="divider">или</div>
              <div className="auth-links">
                Нет аккаунта? <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(false); }}>Регистрация</a>
              </div>
            </>
          )}
          
          {!isLogin && (
            <div className="auth-links">
              Уже есть аккаунт? <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(true); }}>Войти</a>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default AuthPage;
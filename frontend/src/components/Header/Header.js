import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

function Header({ isAuthenticated, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            🍽️ Foodgram
          </Link>
          <nav className="nav">
            <Link to="/" className="nav-link">Рецепты</Link>
            {isAuthenticated ? (
              <>
                <Link to="/recipes/create" className="nav-link">Создать рецепт</Link>
                <Link to="/favorites" className="nav-link">Избранное</Link>
                <Link to="/shopping-cart" className="nav-link">Список покупок</Link>
                <Link to="/subscriptions" className="nav-link">Подписки</Link>
                <button onClick={handleLogout} className="btn btn-secondary">
                  Выйти
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-primary">Войти</Link>
                <Link to="/register" className="btn btn-success">Регистрация</Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;

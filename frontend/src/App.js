import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import RecipeDetail from './pages/RecipeDetail/RecipeDetail';
import CreateRecipe from './pages/CreateRecipe/CreateRecipe';
import Profile from './pages/Profile/Profile';
import Favorites from './pages/Favorites/Favorites';
import ShoppingCart from './pages/ShoppingCart/ShoppingCart';
import Subscriptions from './pages/Subscriptions/Subscriptions';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(
    !!localStorage.getItem('token')
  );

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <div className="App">
        <Header isAuthenticated={isAuthenticated} onLogout={handleLogout} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/recipes/:id" element={<RecipeDetail />} />
            <Route path="/recipes/create" element={<CreateRecipe />} />
            <Route path="/recipes/:id/edit" element={<CreateRecipe />} />
            <Route path="/profile/:id" element={<Profile />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/shopping-cart" element={<ShoppingCart />} />
            <Route path="/subscriptions" element={<Subscriptions />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>&copy; 2026 Foodgram - Продуктовый помощник</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;

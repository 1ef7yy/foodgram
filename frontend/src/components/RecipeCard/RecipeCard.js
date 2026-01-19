import React from 'react';
import { Link } from 'react-router-dom';
import './RecipeCard.css';

function RecipeCard({ recipe, onFavorite, onAddToCart }) {
  return (
    <div className="recipe-card">
      <Link to={`/recipes/${recipe.id}`}>
        <img 
          src={recipe.image} 
          alt={recipe.name}
          className="recipe-image"
        />
      </Link>
      <div className="recipe-info">
        <Link to={`/recipes/${recipe.id}`}>
          <h3 className="recipe-name">{recipe.name}</h3>
        </Link>
        <p className="recipe-author">
          Автор: <Link to={`/profile/${recipe.author.id}`}>{recipe.author.username}</Link>
        </p>
        <div className="recipe-tags">
          {recipe.tags.map(tag => (
            <span key={tag.id} className="tag">{tag.name}</span>
          ))}
        </div>
        <p className="cooking-time">⏱️ {recipe.cooking_time} мин</p>
        <div className="recipe-actions">
          <button 
            className={`btn-icon ${recipe.is_favorited ? 'active' : ''}`}
            onClick={() => onFavorite(recipe.id, recipe.is_favorited)}
            title="Добавить в избранное"
          >
            ❤️
          </button>
          <button 
            className={`btn-icon ${recipe.is_in_shopping_cart ? 'active' : ''}`}
            onClick={() => onAddToCart(recipe.id, recipe.is_in_shopping_cart)}
            title="Добавить в список покупок"
          >
            🛒
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;

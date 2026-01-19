import React, { useState, useEffect } from 'react';
import RecipeCard from '../../components/RecipeCard/RecipeCard';
import { getRecipes, getTags, addToFavorites, removeFromFavorites, addToShoppingCart, removeFromShoppingCart } from '../../api';
import './Home.css';

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [tags, setTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadTags();
  }, []);

  useEffect(() => {
    loadRecipes();
  }, [selectedTags, page]);

  const loadTags = async () => {
    try {
      const response = await getTags();
      setTags(response.data);
    } catch (error) {
      console.error('Error loading tags:', error);
    }
  };

  const loadRecipes = async () => {
    setLoading(true);
    try {
      const params = {
        page,
        tags: selectedTags.join(','),
      };
      const response = await getRecipes(params);
      setRecipes(prev => page === 1 ? response.data.results : [...prev, ...response.data.results]);
      setHasMore(!!response.data.next);
    } catch (error) {
      console.error('Error loading recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTagFilter = (tagSlug) => {
    setSelectedTags(prev => 
      prev.includes(tagSlug) 
        ? prev.filter(t => t !== tagSlug)
        : [...prev, tagSlug]
    );
    setPage(1);
  };

  const handleFavorite = async (recipeId, isFavorited) => {
    try {
      if (isFavorited) {
        await removeFromFavorites(recipeId);
      } else {
        await addToFavorites(recipeId);
      }
      loadRecipes();
    } catch (error) {
      console.error('Error toggling favorite:', error);
      alert('Необходимо войти в систему');
    }
  };

  const handleAddToCart = async (recipeId, isInCart) => {
    try {
      if (isInCart) {
        await removeFromShoppingCart(recipeId);
      } else {
        await addToShoppingCart(recipeId);
      }
      loadRecipes();
    } catch (error) {
      console.error('Error toggling shopping cart:', error);
      alert('Необходимо войти в систему');
    }
  };

  return (
    <div className="home">
      <h1>Рецепты</h1>
      
      <div className="filter-tags">
        {tags.map(tag => (
          <button
            key={tag.id}
            className={`tag-filter ${selectedTags.includes(tag.slug) ? 'active' : ''}`}
            onClick={() => handleTagFilter(tag.slug)}
          >
            {tag.name}
          </button>
        ))}
      </div>

      {loading && page === 1 ? (
        <div className="loading">Загрузка...</div>
      ) : (
        <>
          <div className="recipes-grid">
            {recipes.map(recipe => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onFavorite={handleFavorite}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

          {recipes.length === 0 && (
            <div className="no-recipes">
              <p>Рецепты не найдены</p>
            </div>
          )}

          {hasMore && !loading && (
            <div className="load-more">
              <button onClick={() => setPage(p => p + 1)} className="btn btn-primary">
                Показать еще
              </button>
            </div>
          )}

          {loading && page > 1 && (
            <div className="loading">Загрузка...</div>
          )}
        </>
      )}
    </div>
  );
}

export default Home;

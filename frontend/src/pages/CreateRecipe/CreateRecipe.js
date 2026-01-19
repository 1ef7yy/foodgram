import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getTags, getIngredients, createRecipe, updateRecipe, getRecipe } from '../../api';
import './CreateRecipe.css';

function CreateRecipe() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [tags, setTags] = useState([]);
  const [ingredientSearch, setIngredientSearch] = useState('');
  const [ingredientOptions, setIngredientOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    text: '',
    cooking_time: '',
    tags: [],
    ingredients: [],
    image: null,
  });

  useEffect(() => {
    loadTags();
    if (isEdit) {
      loadRecipe();
    }
  }, [id]);

  const loadTags = async () => {
    try {
      const response = await getTags();
      setTags(response.data);
    } catch (error) {
      console.error('Error loading tags:', error);
    }
  };

  const loadRecipe = async () => {
    try {
      const response = await getRecipe(id);
      const recipe = response.data;
      setFormData({
        name: recipe.name,
        text: recipe.text,
        cooking_time: recipe.cooking_time,
        tags: recipe.tags.map(t => t.id),
        ingredients: recipe.ingredients.map(i => ({
          id: i.id,
          name: i.name,
          measurement_unit: i.measurement_unit,
          amount: i.amount
        })),
        image: null,
      });
    } catch (error) {
      console.error('Error loading recipe:', error);
    }
  };

  const searchIngredients = async (query) => {
    if (!query) {
      setIngredientOptions([]);
      return;
    }
    try {
      const response = await getIngredients({ name: query });
      setIngredientOptions(response.data);
    } catch (error) {
      console.error('Error searching ingredients:', error);
    }
  };

  const handleIngredientSearch = (e) => {
    const value = e.target.value;
    setIngredientSearch(value);
    searchIngredients(value);
  };

  const addIngredient = (ingredient) => {
    if (!formData.ingredients.find(i => i.id === ingredient.id)) {
      setFormData({
        ...formData,
        ingredients: [...formData.ingredients, { ...ingredient, amount: 1 }]
      });
    }
    setIngredientSearch('');
    setIngredientOptions([]);
  };

  const updateIngredientAmount = (ingredientId, amount) => {
    setFormData({
      ...formData,
      ingredients: formData.ingredients.map(i =>
        i.id === ingredientId ? { ...i, amount: parseInt(amount) || 1 } : i
      )
    });
  };

  const removeIngredient = (ingredientId) => {
    setFormData({
      ...formData,
      ingredients: formData.ingredients.filter(i => i.id !== ingredientId)
    });
  };

  const toggleTag = (tagId) => {
    setFormData({
      ...formData,
      tags: formData.tags.includes(tagId)
        ? formData.tags.filter(t => t !== tagId)
        : [...formData.tags, tagId]
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        name: formData.name,
        text: formData.text,
        cooking_time: parseInt(formData.cooking_time),
        tags: formData.tags,
        ingredients: formData.ingredients.map(i => ({
          id: i.id,
          amount: i.amount
        })),
        image: formData.image
      };

      if (isEdit) {
        await updateRecipe(id, data);
      } else {
        await createRecipe(data);
      }
      
      alert(isEdit ? 'Рецепт обновлен!' : 'Рецепт создан!');
      navigate('/');
    } catch (error) {
      console.error('Error saving recipe:', error);
      alert('Ошибка при сохранении рецепта');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-recipe">
      <h1>{isEdit ? 'Редактировать рецепт' : 'Создать рецепт'}</h1>
      
      <form onSubmit={handleSubmit} className="recipe-form">
        <div className="form-group">
          <label>Название рецепта *</label>
          <input
            type="text"
            className="form-control"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>Теги *</label>
          <div className="tags-selector">
            {tags.map(tag => (
              <button
                key={tag.id}
                type="button"
                className={`tag-btn ${formData.tags.includes(tag.id) ? 'active' : ''}`}
                onClick={() => toggleTag(tag.id)}
              >
                {tag.name}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Ингредиенты *</label>
          <div className="ingredient-search">
            <input
              type="text"
              className="form-control"
              placeholder="Поиск ингредиента..."
              value={ingredientSearch}
              onChange={handleIngredientSearch}
            />
            {ingredientOptions.length > 0 && (
              <div className="ingredient-dropdown">
                {ingredientOptions.map(ing => (
                  <div
                    key={ing.id}
                    className="ingredient-option"
                    onClick={() => addIngredient(ing)}
                  >
                    {ing.name} ({ing.measurement_unit})
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="ingredients-list">
            {formData.ingredients.map(ing => (
              <div key={ing.id} className="ingredient-item">
                <span>{ing.name}</span>
                <input
                  type="number"
                  min="1"
                  value={ing.amount}
                  onChange={(e) => updateIngredientAmount(ing.id, e.target.value)}
                />
                <span>{ing.measurement_unit}</span>
                <button
                  type="button"
                  className="btn-remove"
                  onClick={() => removeIngredient(ing.id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Описание *</label>
          <textarea
            className="form-control"
            rows="10"
            value={formData.text}
            onChange={(e) => setFormData({ ...formData, text: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>Время приготовления (минуты) *</label>
          <input
            type="number"
            className="form-control"
            min="1"
            value={formData.cooking_time}
            onChange={(e) => setFormData({ ...formData, cooking_time: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>Изображение {!isEdit && '*'}</label>
          <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleImageChange}
            required={!isEdit}
          />
          {formData.image && (
            <img src={formData.image} alt="Preview" className="image-preview" />
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-success" disabled={loading}>
            {loading ? 'Сохранение...' : (isEdit ? 'Сохранить' : 'Создать')}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/')}
          >
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateRecipe;

import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

// Auth
export const register = (data) => api.post('/users/', data);
export const login = (data) => api.post('/auth/token/login/', data);
export const logout = () => api.post('/auth/token/logout/');
export const getCurrentUser = () => api.get('/users/me/');

// Recipes
export const getRecipes = (params) => api.get('/recipes/', { params });
export const getRecipe = (id) => api.get(`/recipes/${id}/`);
export const createRecipe = (data) => api.post('/recipes/', data);
export const updateRecipe = (id, data) => api.patch(`/recipes/${id}/`, data);
export const deleteRecipe = (id) => api.delete(`/recipes/${id}/`);
export const getShortLink = (id) => api.get(`/recipes/${id}/get-link/`);

// Favorites
export const addToFavorites = (id) => api.post(`/recipes/${id}/favorite/`);
export const removeFromFavorites = (id) => api.delete(`/recipes/${id}/favorite/`);

// Shopping Cart
export const addToShoppingCart = (id) => api.post(`/recipes/${id}/shopping_cart/`);
export const removeFromShoppingCart = (id) => api.delete(`/recipes/${id}/shopping_cart/`);
export const downloadShoppingCart = () => api.get('/recipes/download_shopping_cart/', {
  responseType: 'blob',
});

// Tags & Ingredients
export const getTags = () => api.get('/tags/');
export const getIngredients = (params) => api.get('/ingredients/', { params });

// Users
export const getUsers = (params) => api.get('/users/', { params });
export const getUser = (id) => api.get(`/users/${id}/`);

// Subscriptions
export const getSubscriptions = (params) => api.get('/users/subscriptions/', { params });
export const subscribe = (id) => api.post(`/users/${id}/subscribe/`);
export const unsubscribe = (id) => api.delete(`/users/${id}/subscribe/`);

export default api;

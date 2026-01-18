import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../App.css';

const API_KEY = process.env.REACT_APP_SPOONACULAR_API_KEY;

const isApiConfigured = () => {
  return API_KEY && API_KEY !== 'your_api_key_here' && API_KEY.length > 10;
};

function RecipeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('ingredients');

  useEffect(() => {
    loadRecipeDetails();
  }, [id]);

  const loadRecipeDetails = async () => {
    setLoading(true);
    setError('');
    
    if (!isApiConfigured()) {
      setRecipe(getFallbackRecipe(id));
      setError('Demo mode: Using sample data. Add your API key for full functionality.');
      setLoading(false);
      return;
    }
    
    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}&includeNutrition=false`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch recipe details');
      }
      
      const data = await response.json();
      setRecipe(data);
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to load recipe details. Using sample data.');
      setRecipe(getFallbackRecipe(id));
    } finally {
      setLoading(false);
    }
  };
  

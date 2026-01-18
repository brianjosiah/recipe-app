import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import Header from '../components/Header';
import HeroSearch from '../components/HeroSearch';
import FiltersSection from '../components/FiltersSection';
import Footer from '../components/Footer';
import '../App.css';

const API_KEY = process.env.REACT_APP_SPOONACULAR_API_KEY;

const isApiConfigured = () => {
  return API_KEY && API_KEY !== 'your_api_key_here' && API_KEY.length > 10;
};

const fetchRecipes = async (search = '', filters = {}) => {
  if (!isApiConfigured()) {
    console.warn('API not configured. Using fallback data.');
    return getFallbackRecipes();
  }
  
  let url;
  if (search) {
    url = `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${search}&number=15`;
  } else {
    url = `https://api.spoonacular.com/recipes/random?apiKey=${API_KEY}&number=12`;
  }
  
  if (filters.diet) url += `&diet=${filters.diet}`;
  if (filters.cuisine) url += `&cuisine=${filters.cuisine}`;
  if (filters.type) url += `&type=${filters.type}`;
  if (filters.maxReadyTime) url += `&maxReadyTime=${filters.maxReadyTime}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    const data = await response.json();
    return search ? data.results : data.recipes;
  } catch (error) {
    console.error('API request failed:', error);
    return getFallbackRecipes();
  }
};

const getFallbackRecipes = () => {
  return [
    {
      id: 1,
      title: "Pasta Carbonara",
      image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      readyInMinutes: 30,
      servings: 4,
      spoonacularScore: 85,
      vegetarian: false,
      vegan: false,
      glutenFree: false,
      dairyFree: false,
      summary: "Classic Italian pasta with eggs, cheese, and pancetta. A creamy, delicious dish ready in 30 minutes."
    },
    {
      id: 2,
      title: "Chocolate Chip Cookies",
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      readyInMinutes: 25,
      servings: 24,
      spoonacularScore: 92,
      vegetarian: true,
      vegan: false,
      glutenFree: false,
      dairyFree: false,
      summary: "Soft and chewy homemade chocolate chip cookies. Perfect with a glass of milk!"
    },
  ];
};

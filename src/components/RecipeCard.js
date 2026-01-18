import React from 'react';
import './RecipeCard.css';

function RecipeCard({ recipe, onViewDetails }) {
  const getDietaryTags = () => {
    const tags = [];
    if (recipe.vegetarian) tags.push('🌱 Veg');
    if (recipe.vegan) tags.push('🌿 Vegan');
    if (recipe.glutenFree) tags.push('🌾 GF');
    if (recipe.dairyFree) tags.push('🥛 DF');
    return tags;
  };

  const dietaryTags = getDietaryTags();

  return (
    <div className="recipe-card">
      <div className="recipe-image-container">
        <img 
          src={recipe.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'} 
          alt={recipe.title}
          className="recipe-image"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
          }}
        />
        {dietaryTags.length > 0 && (
          <div className="dietary-tags">
            {dietaryTags.map((tag, index) => (
              <span key={index} className="dietary-tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
      
      <div className="recipe-info">
        <h3 className="recipe-title">{recipe.title}</h3>
        
        <div className="recipe-meta">
          <span className="meta-item">
            ⏱️ {recipe.readyInMinutes || 30} min
          </span>
          <span className="meta-item">
            👥 {recipe.servings || 4} servings
          </span>
          {recipe.spoonacularScore && (
            <span className="score">
              ⭐ {Math.round(recipe.spoonacularScore)}/100
            </span>
          )}
        </div>
        
        <p className="recipe-description">
          {recipe.summary 
            ? recipe.summary.replace(/<[^>]+>/g, '').substring(0, 120) + '...'
            : 'A delicious recipe worth trying!'}
        </p>
        
        <div className="card-actions">
          <button 
            className="view-recipe-btn"
            onClick={() => onViewDetails(recipe.id)}
          >
            <span className="btn-icon">👨‍🍳</span>
            View Recipe Steps
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;

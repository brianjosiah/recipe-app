import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../App.css';

const categories = [
  { id: 1, name: 'Italian', image: 'https://images.unsplash.com/photo-1535930730894-b2d5eb2e90cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', count: 156 },
  { id: 2, name: 'Mexican', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', count: 89 },
  { id: 3, name: 'Indian', image: 'https://images.unsplash.com/photo-1585937421612-70ca003675ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', count: 134 },
  { id: 4, name: 'Chinese', image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', count: 112 },
  { id: 5, name: 'Desserts', image: 'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', count: 203 },
  { id: 6, name: 'Vegetarian', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', count: 178 },
  { id: 7, name: 'Quick Meals', image: 'https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', count: 95 },
  { id: 8, name: 'Healthy', image: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', count: 167 },
];

function CategoriesPage() {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate(`/?cuisine=${categoryName.toLowerCase()}`);
  };

  return (
    <>
      <Header />
      
      <div className="categories-container">
        <div className="page-header">
          <h1 className="page-title">Recipe Categories</h1>
          <p className="page-subtitle">Browse recipes by cuisine, diet, or type</p>
        </div>
        
        <div className="categories-grid">
          {categories.map(category => (
            <div 
              key={category.id} 
              className="category-card"
              onClick={() => handleCategoryClick(category.name)}
            >
              <div className="category-image">
                <img src={category.image} alt={category.name} />
                <div className="category-overlay">
                  <h3 className="category-name">{category.name}</h3>
                  <p className="category-count">{category.count} recipes</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="dietary-section">
          <h2>Dietary Preferences</h2>
          <div className="dietary-tags-grid">
            {['Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Paleo'].map(diet => (
              <button 
                key={diet}
                className="dietary-tag-btn"
                onClick={() => navigate(`/?diet=${diet.toLowerCase()}`)}
              >
                {diet}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </>
  );
}

export default CategoriesPage;

import React from 'react';

function FiltersSection({ filters, handleFilterChange }) {
  return (
    <section className="filters-section">
      <h3 className="filters-title">Filter Recipes</h3>
      <div className="filters-grid">
        <div className="filter-group">
          <label className="filter-label">Diet</label>
          <select 
            className="filter-select"
            value={filters.diet}
            onChange={(e) => handleFilterChange('diet', e.target.value)}
          >
            <option value="">All Diets</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="gluten-free">Gluten Free</option>
            <option value="dairy-free">Dairy Free</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Cuisine</label>
          <select 
            className="filter-select"
            value={filters.cuisine}
            onChange={(e) => handleFilterChange('cuisine', e.target.value)}
          >
            <option value="">All Cuisines</option>
            <option value="italian">Italian</option>
            <option value="mexican">Mexican</option>
            <option value="indian">Indian</option>
            <option value="chinese">Chinese</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Meal Type</label>
          <select 
            className="filter-select"
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
          >
            <option value="">All Types</option>
            <option value="main course">Main Course</option>
            <option value="dessert">Dessert</option>
            <option value="appetizer">Appetizer</option>
            <option value="salad">Salad</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Max Cooking Time</label>
          <select 
            className="filter-select"
            value={filters.maxReadyTime}
            onChange={(e) => handleFilterChange('maxReadyTime', e.target.value)}
          >
            <option value="">Any Time</option>
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="45">45 minutes</option>
            <option value="60">1 hour</option>
          </select>
        </div>
      </div>
    </section>
  );
}

export default FiltersSection;

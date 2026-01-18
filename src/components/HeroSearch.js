import React from 'react';

function HeroSearch({ searchQuery, setSearchQuery, handleSearch }) {
  return (
    <section className="hero-search">
      <div className="hero-content">
        <h1 className="hero-title">Find your favourite Recipes</h1>
        <p className="hero-subtitle">Search thousands of recipes</p>
        
        <div className="search-container">
          <form onSubmit={handleSearch} className="search-box">
            <input
              type="text"
              className="search-input"
              placeholder="Search for recipes (e.g., pasta, chicken, dessert)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-btn">
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default HeroSearch;

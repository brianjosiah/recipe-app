import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="app-header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">👨‍🍳</span>
          <h1>josh recipes</h1>
        </Link>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/">About</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;

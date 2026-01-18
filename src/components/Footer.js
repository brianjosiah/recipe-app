import React from 'react';

function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <p>© {new Date().getFullYear()} Recipe App. Powered by Spoonacular API.</p>
        <p className="disclaimer">
          Free tier limited to 150 requests per day. Images provided by Spoonacular.
        </p>
        <div className="footer-links">
          <a href="https://spoonacular.com/food-api" target="_blank" rel="noopener noreferrer">
            API Docs
          </a>
          <a href="/privacy">Privacy</a>
          <a href="/contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

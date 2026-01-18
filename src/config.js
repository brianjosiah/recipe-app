const config = {
  api: {
    key: process.env.REACT_APP_SPOONACULAR_API_KEY,
    baseUrl: 'https://api.spoonacular.com',
    endpoints: {
      search: '/recipes/complexSearch',
      random: '/recipes/random',
      details: (id) => `/recipes/${id}/information`
    }
  },
  
  app: {
    name: 'Finders Recipes',
    version: '1.0.0',
    fallbackImage: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  
  isApiConfigured() {
    return this.api.key && 
           this.api.key !== 'your_api_key_here' && 
           this.api.key.length > 10;
  },
  
  getApiUrl(endpoint, params = {}) {
    if (!this.isApiConfigured()) {
      throw new Error('API not configured. Please set REACT_APP_SPOONACULAR_API_KEY in .env file.');
    }
    
    const queryParams = new URLSearchParams({
      apiKey: this.api.key,
      ...params
    });
    
    return `${this.api.baseUrl}${endpoint}?${queryParams.toString()}`;
  }
};

export default config;

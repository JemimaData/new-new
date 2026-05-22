const BASE_URL = 'http://localhost:8000/api';

class ApiService {
  async get(endpoint) {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`);
      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error(`API GET error [${endpoint}]:`, error);
      throw error;
    }
  }

  async post(endpoint, body) {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error(`API POST error [${endpoint}]:`, error);
      throw error;
    }
  }

  // Products
  getProducts(category = null, fabric = null) {
    let query = '/products';
    const params = [];
    if (category) params.push(`category=${category}`);
    if (fabric) params.push(`fabric=${fabric}`);
    if (params.length) query += `?${params.join('&')}`;
    return this.get(query);
  }

  // Categories
  getCategories() {
    return this.get('/categories');
  }

  // Fabrics
  getFabrics() {
    return this.get('/fabrics');
  }

  // Testimonials
  getTestimonials() {
    return this.get('/testimonials');
  }

  // Tailors
  getTailors(gender = null) {
    const query = gender ? `/tailors?gender=${gender}` : '/tailors';
    return this.get(query);
  }

  // Search
  search(query) {
    return this.get(`/search?q=${encodeURIComponent(query)}`);
  }

  // Subscribe newsletter
  subscribe(email) {
    return this.post('/subscribe', { email });
  }

  // Favorites
  toggleFavorite(productId) {
    return this.post('/favorites/toggle', { product_id: productId });
  }
}

export default new ApiService();

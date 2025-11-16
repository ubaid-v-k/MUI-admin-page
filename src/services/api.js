const API_BASE = 'https://api.escuelajs.co/api/v1';

export const api = {
  // Products
  getProducts: async (limit = 50) => {
    const res = await fetch(`${API_BASE}/products?limit=${limit}`);
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
  },
  
  getProduct: async (id) => {
    const res = await fetch(`${API_BASE}/products/${id}`);
    if (!res.ok) throw new Error('Failed to fetch product');
    return res.json();
  },
  
  createProduct: async (data) => {
    const res = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...data,
        price: parseFloat(data.price),
        categoryId: parseInt(data.categoryId)
      })
    });
    if (!res.ok) throw new Error('Failed to create product');
    return res.json();
  },
  
  updateProduct: async (id, data) => {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: data.title,
        price: parseFloat(data.price),
        description: data.description,
        categoryId: parseInt(data.categoryId),
        images: data.images
      })
    });
    if (!res.ok) throw new Error('Failed to update product');
    return res.json();
  },
  
  deleteProduct: async (id) => {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Failed to delete product');
    return res.json();
  },

  // Categories
  getCategories: async () => {
    const res = await fetch(`${API_BASE}/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  },
  
  createCategory: async (data) => {
    const res = await fetch(`${API_BASE}/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to create category');
    return res.json();
  },
  
  updateCategory: async (id, data) => {
    const res = await fetch(`${API_BASE}/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: data.name,
        image: data.image
      })
    });
    if (!res.ok) throw new Error('Failed to update category');
    return res.json();
  },
  
  deleteCategory: async (id) => {
    const res = await fetch(`${API_BASE}/categories/${id}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Failed to delete category');
    return res.json();
  }
};
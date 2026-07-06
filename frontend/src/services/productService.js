import api from './api';

// Get products with optional search/category/pagination filters
export const getProducts = (params) => api.get('/products', { params }).then((res) => res.data);

// Get a single product by ID
export const getProductById = (id) => api.get(`/products/${id}`).then((res) => res.data);

// Get all categories
export const getCategories = () => api.get('/categories').then((res) => res.data);

// Admin: create / update / delete product
export const createProduct = (data) => api.post('/products', data).then((res) => res.data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data).then((res) => res.data);
export const deleteProduct = (id) => api.delete(`/products/${id}`).then((res) => res.data);

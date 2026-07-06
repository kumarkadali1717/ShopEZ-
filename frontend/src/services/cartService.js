import api from './api';

// Get the logged in user's cart
export const getCart = () => api.get('/cart').then((res) => res.data);

// Add an item to the cart
export const addToCart = (productId, quantity) =>
  api.post('/cart', { productId, quantity }).then((res) => res.data);

// Update quantity of an existing cart item
export const updateCartItem = (productId, quantity) =>
  api.put(`/cart/${productId}`, { quantity }).then((res) => res.data);

// Remove an item from the cart
export const removeFromCart = (productId) => api.delete(`/cart/${productId}`).then((res) => res.data);

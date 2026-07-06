import api from './api';

// Place an order (checkout) from the current cart
export const createOrder = (data) => api.post('/orders', data).then((res) => res.data);

// Get logged in user's order history
export const getMyOrders = () => api.get('/orders/my-orders').then((res) => res.data);

// Get single order details
export const getOrderById = (id) => api.get(`/orders/${id}`).then((res) => res.data);

// Admin: get all orders / update status
export const getAllOrders = () => api.get('/orders').then((res) => res.data);
export const updateOrderStatus = (id, status) =>
  api.put(`/orders/${id}/status`, { status }).then((res) => res.data);

// Admin: dashboard stats
export const getDashboardStats = () => api.get('/admin/stats').then((res) => res.data);

// Admin: users
export const getUsers = () => api.get('/users').then((res) => res.data);
export const deleteUser = (id) => api.delete(`/users/${id}`).then((res) => res.data);

// Admin: categories
export const createCategory = (data) => api.post('/categories', data).then((res) => res.data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`).then((res) => res.data);

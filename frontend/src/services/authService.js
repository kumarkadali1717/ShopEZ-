import api from './api';

// Register a new user
export const registerUser = (data) => api.post('/auth/register', data).then((res) => res.data);

// Login existing user
export const loginUser = (data) => api.post('/auth/login', data).then((res) => res.data);

// Get logged in user's profile
export const getProfile = () => api.get('/users/profile').then((res) => res.data);

// Update logged in user's profile
export const updateProfile = (data) => api.put('/users/profile', data).then((res) => res.data);

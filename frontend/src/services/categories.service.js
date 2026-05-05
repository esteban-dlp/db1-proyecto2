import api from './api.js';

export const getAll = () => api.get('/categories');

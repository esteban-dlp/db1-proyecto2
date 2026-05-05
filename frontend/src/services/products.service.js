import api from './api.js';

export const getAll    = ()         => api.get('/products');
export const create    = (data)     => api.post('/products', data);
export const update    = (id, data) => api.put(`/products/${id}`, data);
export const remove    = (id)       => api.delete(`/products/${id}`);

import api from './api.js';

export const createSale = (data) => api.post('/sales', data);
export const getRecent  = ()     => api.get('/sales');

import api from './api.js';

export const login  = (username, password) => api.post('/auth/login',  { username, password });
export const logout = ()                   => api.post('/auth/logout');

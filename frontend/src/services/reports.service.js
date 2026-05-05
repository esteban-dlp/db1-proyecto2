import api from './api.js';

export const salesWithCustomersEmployees  = () => api.get('/reports/sales-with-customers-employees');
export const productsWithCategoryProvider = () => api.get('/reports/products-with-category-provider');
export const fullSalesDetail              = () => api.get('/reports/full-sales-detail');
export const productsAboveAvgPrice        = () => api.get('/reports/products-above-average-price');
export const customersWithSales           = () => api.get('/reports/customers-with-sales');
export const productsSoldGrouped          = () => api.get('/reports/products-sold-grouped');
export const topProductsCte               = () => api.get('/reports/top-products-cte');
export const salesSummaryView             = () => api.get('/reports/sales-summary-view');
export const exportCsvUrl                 = ()  => '/api/reports/export/sales-summary-csv';

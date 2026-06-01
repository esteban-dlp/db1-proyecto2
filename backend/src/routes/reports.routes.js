const router      = require('express').Router();
const ctrl        = require('../controllers/reports.controller');
const auth        = require('../middleware/auth.middleware');
const requireRole = require('../middleware/role.middleware');

// Reportes: solo admin, gerente y reportes
const canReport = requireRole('admin', 'gerente', 'reportes');

router.get('/sales-with-customers-employees',  auth, canReport, ctrl.salesWithCustomersEmployees);
router.get('/products-with-category-provider', auth, canReport, ctrl.productsWithCategoryProvider);
router.get('/full-sales-detail',               auth, canReport, ctrl.fullSalesDetail);
router.get('/products-above-average-price',    auth, canReport, ctrl.productsAboveAvgPrice);
router.get('/customers-with-sales',            auth, canReport, ctrl.customersWithSales);
router.get('/products-sold-grouped',           auth, canReport, ctrl.productsSoldGrouped);
router.get('/top-products-cte',                auth, canReport, ctrl.topProductsCte);
router.get('/sales-summary-view',              auth, canReport, ctrl.salesSummaryView);
router.get('/export/sales-summary-csv',        auth, canReport, ctrl.exportSalesCsv);

module.exports = router;

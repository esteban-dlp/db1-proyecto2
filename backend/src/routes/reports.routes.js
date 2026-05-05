const router = require('express').Router();
const ctrl   = require('../controllers/reports.controller');
const auth   = require('../middleware/auth.middleware');

router.get('/sales-with-customers-employees',  auth, ctrl.salesWithCustomersEmployees);
router.get('/products-with-category-provider', auth, ctrl.productsWithCategoryProvider);
router.get('/full-sales-detail',               auth, ctrl.fullSalesDetail);
router.get('/products-above-average-price',    auth, ctrl.productsAboveAvgPrice);
router.get('/customers-with-sales',            auth, ctrl.customersWithSales);
router.get('/products-sold-grouped',           auth, ctrl.productsSoldGrouped);
router.get('/top-products-cte',                auth, ctrl.topProductsCte);
router.get('/sales-summary-view',              auth, ctrl.salesSummaryView);
router.get('/export/sales-summary-csv',        auth, ctrl.exportSalesCsv);

module.exports = router;

const router      = require('express').Router();
const ctrl        = require('../controllers/sales.controller');
const auth        = require('../middleware/auth.middleware');
const requireRole = require('../middleware/role.middleware');

// Lectura: todos los roles autenticados
router.get('/', auth, ctrl.getRecent);

// Crear venta: admin, gerente, cajero
router.post('/', auth, requireRole('admin', 'gerente', 'cajero'), ctrl.createSale);

module.exports = router;

const router      = require('express').Router();
const ctrl        = require('../controllers/categories.controller');
const auth        = require('../middleware/auth.middleware');
const requireRole = require('../middleware/role.middleware');

// Categorías son necesarias para crear/editar productos (admin, gerente) y para ventas (cajero)
router.get('/', auth, requireRole('admin', 'gerente', 'cajero', 'bodeguero'), ctrl.getAll);

module.exports = router;

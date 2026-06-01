const router      = require('express').Router();
const ctrl        = require('../controllers/employees.controller');
const auth        = require('../middleware/auth.middleware');
const requireRole = require('../middleware/role.middleware');

// Solo admin y gerente pueden ver empleados
router.get('/', auth, requireRole('admin', 'gerente', 'cajero', 'reportes'), ctrl.getAll);

module.exports = router;

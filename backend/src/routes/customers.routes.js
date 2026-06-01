const router      = require('express').Router();
const ctrl        = require('../controllers/customers.controller');
const auth        = require('../middleware/auth.middleware');
const requireRole = require('../middleware/role.middleware');

// Lectura: admin, gerente, cajero
router.get('/',    auth, requireRole('admin', 'gerente', 'cajero'), ctrl.getAll);
router.get('/:id', auth, requireRole('admin', 'gerente', 'cajero'), ctrl.getById);

// Escritura: admin y gerente
router.post('/',      auth, requireRole('admin', 'gerente'), ctrl.create);
router.put('/:id',    auth, requireRole('admin', 'gerente'), ctrl.update);
router.delete('/:id', auth, requireRole('admin', 'gerente'), ctrl.remove);

module.exports = router;

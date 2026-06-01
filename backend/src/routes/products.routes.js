const router      = require('express').Router();
const ctrl        = require('../controllers/products.controller');
const auth        = require('../middleware/auth.middleware');
const requireRole = require('../middleware/role.middleware');

// Lectura: todos los roles autenticados
router.get('/',    auth, ctrl.getAll);
router.get('/:id', auth, ctrl.getById);

// Escritura: solo admin y gerente
router.post('/',      auth, requireRole('admin', 'gerente'), ctrl.create);
router.put('/:id',    auth, requireRole('admin', 'gerente'), ctrl.update);
router.delete('/:id', auth, requireRole('admin'),            ctrl.remove);

module.exports = router;

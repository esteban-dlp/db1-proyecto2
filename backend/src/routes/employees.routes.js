const router = require('express').Router();
const ctrl   = require('../controllers/employees.controller');
const auth   = require('../middleware/auth.middleware');

router.get('/', auth, ctrl.getAll);

module.exports = router;

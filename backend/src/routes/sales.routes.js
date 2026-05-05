const router = require('express').Router();
const ctrl   = require('../controllers/sales.controller');
const auth   = require('../middleware/auth.middleware');

router.get('/',  auth, ctrl.getRecent);
router.post('/', auth, ctrl.createSale);

module.exports = router;

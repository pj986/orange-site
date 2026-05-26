const router = require('express').Router();
const ctrl = require('../controllers/publicController');

router.get('/', ctrl.home);
router.get('/api/offres', ctrl.apiOffres);

router.get('/contact', ctrl.contact);
router.post('/contact', ctrl.saveMessage);

module.exports = router;
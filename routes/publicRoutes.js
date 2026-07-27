const router = require('express').Router();
const ctrl = require('../controllers/publicController');
const { isUser } = require('../utils/middleware');
router.get('/', ctrl.home);
router.get('/api/offres', ctrl.apiOffres);

router.get('/contact', ctrl.contact);
router.post('/contact', ctrl.saveMessage);
router.get('/account', isUser, ctrl.account);
router.get('/logout', ctrl.logout);

module.exports = router;
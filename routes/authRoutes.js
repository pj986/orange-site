const router = require('express').Router();
const ctrl = require('../controllers/authController');

// LOGIN
router.get('/login', ctrl.loginPage);
router.post('/login', ctrl.login);

// 2FA
router.get('/2fa', ctrl.twoFactorPage);
router.post('/2fa', ctrl.verify2FA);
// INSCRIPTION
router.get('/register', ctrl.registerPage);
router.post('/register', ctrl.register);

// LOGIN USER
router.post('/login-user', ctrl.loginUser);

module.exports = router;
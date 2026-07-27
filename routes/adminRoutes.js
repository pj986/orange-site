const router = require('express').Router();
const ctrl = require('../controllers/adminController');
const multer = require('multer');

const storage = multer.diskStorage({
  destination: './public/images/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// ROUTES
router.get('/offres', ctrl.offersPage);
router.post('/offres', upload.single('image'), ctrl.createOffer);
router.post('/offres/delete/:id', ctrl.deleteOffer);
router.get('/offres/edit/:id', ctrl.editOfferPage);
router.post('/offres/edit/:id', upload.single('image'), ctrl.updateOffer);
router.get('/logs', ctrl.logsPage);

// API
router.get('/api/offres', ctrl.getOffersAPI);

module.exports = router;
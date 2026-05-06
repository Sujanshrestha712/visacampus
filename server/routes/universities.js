const express = require('express');
const router = express.Router();
const {
    getUniversities, getUniversity, createUniversity,
    updateUniversity, deleteUniversity, getCountries,
    recommendSmartUniversities
} = require('../controllers/universityController');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/recommend-smart', recommendSmartUniversities);
router.get('/countries/list', getCountries);
router.route('/')
    .get(getUniversities)
    .post(protect, adminOnly, upload.single('logo'), createUniversity);

router.route('/:id')
    .get(getUniversity)
    .put(protect, adminOnly, upload.single('logo'), updateUniversity)
    .delete(protect, adminOnly, deleteUniversity);

module.exports = router;

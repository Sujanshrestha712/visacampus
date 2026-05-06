const express = require('express');
const router = express.Router();
const {
    getCarousels, getAllCarousels, createCarousel,
    updateCarousel, deleteCarousel
} = require('../controllers/carouselController');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/')
    .get(getCarousels)
    .post(protect, adminOnly, upload.single('image'), createCarousel);

router.get('/all', protect, adminOnly, getAllCarousels);

router.route('/:id')
    .put(protect, adminOnly, upload.single('image'), updateCarousel)
    .delete(protect, adminOnly, deleteCarousel);

module.exports = router;

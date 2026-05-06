const express = require('express');
const router = express.Router();
const {
    getTestimonials, getAllTestimonials, createTestimonial,
    updateTestimonial, deleteTestimonial
} = require('../controllers/testimonialController');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/')
    .get(getTestimonials)
    .post(protect, adminOnly, upload.single('image'), createTestimonial);

router.get('/all', protect, adminOnly, getAllTestimonials);

router.route('/:id')
    .put(protect, adminOnly, upload.single('image'), updateTestimonial)
    .delete(protect, adminOnly, deleteTestimonial);

module.exports = router;

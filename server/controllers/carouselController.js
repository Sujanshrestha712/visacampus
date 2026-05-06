const Carousel = require('../models/Carousel');

// @desc    Get active carousel items
// @route   GET /api/carousels
// @access  Public
exports.getCarousels = async (req, res) => {
    try {
        const carousels = await Carousel.find({ isActive: true }).sort({ order: 1 });
        res.json({ success: true, carousels });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get all carousel items (admin)
// @route   GET /api/carousels/all
// @access  Admin
exports.getAllCarousels = async (req, res) => {
    try {
        const carousels = await Carousel.find().sort({ order: 1 });
        res.json({ success: true, carousels });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Create carousel item
// @route   POST /api/carousels
// @access  Admin
exports.createCarousel = async (req, res) => {
    try {
        if (req.file) {
            req.body.image = `/uploads/${req.file.filename}`;
        }
        const carousel = await Carousel.create(req.body);
        res.status(201).json({ success: true, carousel });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update carousel item
// @route   PUT /api/carousels/:id
// @access  Admin
exports.updateCarousel = async (req, res) => {
    try {
        if (req.file) {
            req.body.image = `/uploads/${req.file.filename}`;
        }
        const carousel = await Carousel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!carousel) {
            return res.status(404).json({ success: false, message: 'Carousel item not found' });
        }
        res.json({ success: true, carousel });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete carousel item
// @route   DELETE /api/carousels/:id
// @access  Admin
exports.deleteCarousel = async (req, res) => {
    try {
        await Carousel.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Carousel item deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

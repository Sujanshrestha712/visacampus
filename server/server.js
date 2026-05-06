const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const connectDB = require('./config/db');

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files - serve uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/universities', require('./routes/universities'));
app.use('/api/contacts', require('./routes/contacts'));
app.use('/api/testimonials', require('./routes/testimonials'));
app.use('/api/carousels', require('./routes/carousels'));
app.use('/api/newsletters', require('./routes/newsletters'));

// Dashboard stats endpoint
app.get('/api/dashboard/stats', require('./middleware/auth').protect, require('./middleware/auth').adminOnly, async (req, res) => {
    try {
        const University = require('./models/University');
        const Contact = require('./models/Contact');
        const Testimonial = require('./models/Testimonial');
        const Newsletter = require('./models/Newsletter');

        const [universities, contacts, testimonials, subscribers] = await Promise.all([
            University.countDocuments(),
            Contact.countDocuments(),
            Testimonial.countDocuments(),
            Newsletter.countDocuments()
        ]);

        const recentContacts = await Contact.find().sort({ createdAt: -1 }).limit(5);

        res.json({
            success: true,
            stats: { universities, contacts, testimonials, subscribers },
            recentContacts
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;

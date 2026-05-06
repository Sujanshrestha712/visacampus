const mongoose = require('mongoose');

const universitySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'University name is required'],
        trim: true
    },
    country: {
        type: String,
        required: [true, 'Country is required'],
        trim: true,
        index: true
    },
    city: {
        type: String,
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Description is required']
    },
    courses: [{
        type: String,
        trim: true
    }],
    fees: {
        min: { type: Number, default: 0 },
        max: { type: Number, default: 0 },
        currency: { type: String, default: 'USD' }
    },
    ranking: {
        type: Number,
        default: null
    },
    scholarships: {
        available: { type: Boolean, default: false },
        details: { type: String, default: '' }
    },
    logo: {
        type: String,
        default: ''
    },
    coverImage: {
        type: String,
        default: ''
    },
    rating: {
        type: Number,
        default: 0
    },
    employabilityRate: {
        type: Number,
        default: 0
    },
    website: {
        type: String,
        default: ''
    },
    intake: [{
        type: String
    }],
    requirements: {
        type: String,
        default: ''
    },
    featured: {
        type: Boolean,
        default: false
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

// Text index for search
universitySchema.index({ name: 'text', country: 'text', courses: 'text' });

module.exports = mongoose.model('University', universitySchema);

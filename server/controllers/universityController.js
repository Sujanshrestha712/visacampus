const University = require('../models/University');

// @desc    Get all universities with search/filter
// @route   GET /api/universities
// @access  Public
exports.getUniversities = async (req, res) => {
    try {
        const { country, course, minFees, maxFees, ranking, scholarships, search, featured, page = 1, limit = 12 } = req.query;

        let query = { isActive: true };

        if (country) query.country = { $regex: country, $options: 'i' };
        if (course) query.courses = { $regex: course, $options: 'i' };
        if (minFees) query['fees.min'] = { $gte: parseInt(minFees) };
        if (maxFees) query['fees.max'] = { $lte: parseInt(maxFees) };
        if (ranking) query.ranking = { $lte: parseInt(ranking) };
        if (scholarships === 'true') query['scholarships.available'] = true;
        if (featured === 'true') query.featured = true;
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { country: { $regex: search, $options: 'i' } },
                { courses: { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const total = await University.countDocuments(query);
        const universities = await University.find(query)
            .sort({ featured: -1, ranking: 1, createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        res.json({
            success: true,
            count: universities.length,
            total,
            totalPages: Math.ceil(total / parseInt(limit)),
            currentPage: parseInt(page),
            universities
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get single university
// @route   GET /api/universities/:id
// @access  Public
exports.getUniversity = async (req, res) => {
    try {
        const university = await University.findById(req.params.id);
        if (!university) {
            return res.status(404).json({ success: false, message: 'University not found' });
        }
        res.json({ success: true, university });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Create university
// @route   POST /api/universities
// @access  Admin
exports.createUniversity = async (req, res) => {
    try {
        if (req.file) {
            req.body.logo = `/uploads/${req.file.filename}`;
        }
        const university = await University.create(req.body);
        res.status(201).json({ success: true, university });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update university
// @route   PUT /api/universities/:id
// @access  Admin
exports.updateUniversity = async (req, res) => {
    try {
        if (req.file) {
            req.body.logo = `/uploads/${req.file.filename}`;
        }
        const university = await University.findByIdAndUpdate(req.params.id, req.body, {
            new: true, runValidators: true
        });
        if (!university) {
            return res.status(404).json({ success: false, message: 'University not found' });
        }
        res.json({ success: true, university });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete university
// @route   DELETE /api/universities/:id
// @access  Admin
exports.deleteUniversity = async (req, res) => {
    try {
        const university = await University.findByIdAndDelete(req.params.id);
        if (!university) {
            return res.status(404).json({ success: false, message: 'University not found' });
        }
        res.json({ success: true, message: 'University deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get unique countries list
// @route   GET /api/universities/countries/list
// @access  Public
exports.getCountries = async (req, res) => {
    try {
        const countries = await University.distinct('country', { isActive: true });
        res.json({ success: true, countries });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Recommend smart universities
// @route   GET /api/universities/recommend-smart
// @access  Public
exports.recommendSmartUniversities = async (req, res) => {
    try {
        const { country, course, budget, preferredRanking, scholarshipPreference } = req.query;

        // Apply filters
        let query = { isActive: true };
        if (country) query.country = { $regex: new RegExp(country, 'i') };
        if (course) query.courses = { $regex: new RegExp(course, 'i') };

        // Fetch universities
        const universities = await University.find(query);

        const studentBudget = parseFloat(budget) || 1000000; // Default large budget if not provided

        // Calculate scores
        const scoredUniversities = universities.map(uni => {
            const tuitionFees = uni.fees?.min || 0;
            const ranking = uni.ranking || 100; // Assuming 100 is low ranking
            
            // 1. Ranking Score (35%)
            let rankingScore = 100 - ranking;
            if (rankingScore < 0) rankingScore = 0;

            // 2. Budget Compatibility (30%)
            let budgetScore = 100 - ((tuitionFees / studentBudget) * 100);
            if (budgetScore < 0) budgetScore = 0;
            if (budgetScore > 100) budgetScore = 100;

            // 3. Scholarship Availability (20%)
            const scholarshipAvailable = uni.scholarships?.available || false;
            let scholarshipScore = scholarshipAvailable ? 100 : 40;
            if (scholarshipPreference === 'true' && !scholarshipAvailable) {
                scholarshipScore -= 20; // Penalize if preferred but not available
            }

            // 4. Employability Rate (10%)
            const employabilityScore = uni.employabilityRate || 0;

            // 5. Student Rating (5%)
            const ratingScore = (uni.rating || 0) * 20;

            // Final Weighted Score
            const score = (rankingScore * 0.35) + 
                          (budgetScore * 0.30) + 
                          (scholarshipScore * 0.20) + 
                          (employabilityScore * 0.10) + 
                          (ratingScore * 0.05);

            return {
                _id: uni._id,
                name: uni.name,
                country: uni.country,
                tuitionFees,
                ranking: uni.ranking || null,
                scholarshipAvailable,
                logo: uni.logo,
                score: parseFloat(score.toFixed(2))
            };
        });

        // Sort by score descending
        scoredUniversities.sort((a, b) => b.score - a.score);

        // Return top 5
        const topUniversities = scoredUniversities.slice(0, 5);

        res.json({
            success: true,
            universities: topUniversities
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

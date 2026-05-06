import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
    HiOutlineLocationMarker, 
    HiOutlineCurrencyDollar, 
    HiOutlineAcademicCap,
    HiOutlineStar,
    HiCheckCircle
} from 'react-icons/hi';
import { universityAPI } from '../../services/api';

const SmartRecommendation = () => {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState([]);
    const [hasSearched, setHasSearched] = useState(false);
    
    const [filters, setFilters] = useState({
        country: '',
        course: '',
        budget: 50000,
        scholarshipPreference: false
    });

    const courses = [
        'Computer Science', 'Business', 'Engineering', 'Medicine', 
        'Law', 'Arts', 'Science', 'Education', 'Data Science'
    ];

    useEffect(() => {
        universityAPI.getCountries()
            .then(res => setCountries(res.data.countries))
            .catch(err => console.error(err));
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        setHasSearched(true);
        try {
            const params = {
                country: filters.country,
                course: filters.course,
                budget: filters.budget,
                scholarshipPreference: filters.scholarshipPreference
            };
            const { data } = await universityAPI.recommendSmart(params);
            setResults(data.universities || []);
        } catch (error) {
            console.error("Error fetching recommendations:", error);
        }
        setLoading(false);
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            {/* Hero Section */}
            <section className="relative overflow-hidden" style={{ background: 'var(--gradient-secondary)' }}>
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
                <div className="container relative z-10 text-center py-20 px-4">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }} 
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-4" 
                        style={{ fontFamily: 'var(--font-display)' }}
                    >
                        Smart AI University Matcher
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        transition={{ delay: 0.1 }}
                        className="text-gray-200 text-lg max-w-2xl mx-auto mb-8"
                    >
                        Find your perfect university using our advanced weighted recommendation algorithm based on your budget, course, and preferences.
                    </motion.p>
                </div>
            </section>

            {/* Recommendation Tool Container */}
            <div className="container max-w-7xl mx-auto px-4 -mt-10 relative z-20">
                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 mb-12">
                    <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
                        
                        {/* Country Filter */}
                        <div>
                            <label className="form-label block text-gray-700 font-medium mb-2">Target Country</label>
                            <select
                                value={filters.country}
                                onChange={(e) => setFilters({ ...filters, country: e.target.value })}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-primary)] outline-none transition"
                            >
                                <option value="">Any Country</option>
                                {countries.map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>

                        {/* Course Filter */}
                        <div>
                            <label className="form-label block text-gray-700 font-medium mb-2">Desired Course</label>
                            <select
                                value={filters.course}
                                onChange={(e) => setFilters({ ...filters, course: e.target.value })}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-primary)] outline-none transition"
                            >
                                <option value="">Any Course</option>
                                {courses.map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>

                        {/* Budget Slider */}
                        <div>
                            <label className="form-label flex justify-between text-gray-700 font-medium mb-2">
                                <span>Max Budget</span>
                                <span className="text-[var(--color-primary)] font-bold">${filters.budget.toLocaleString()}</span>
                            </label>
                            <input
                                type="range"
                                min="5000"
                                max="150000"
                                step="1000"
                                value={filters.budget}
                                onChange={(e) => setFilters({ ...filters, budget: Number(e.target.value) })}
                                className="w-full accent-[var(--color-primary)] cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>$5k</span>
                                <span>$150k+</span>
                            </div>
                        </div>

                        {/* Submit Button & Checkbox */}
                        <div className="flex flex-col justify-end gap-3 h-full">
                            <label className="flex items-center gap-2 text-sm cursor-pointer text-gray-700 font-medium">
                                <input
                                    type="checkbox"
                                    checked={filters.scholarshipPreference}
                                    onChange={(e) => setFilters({ ...filters, scholarshipPreference: e.target.checked })}
                                    className="w-5 h-5 rounded accent-[var(--color-primary)] cursor-pointer"
                                />
                                Must Have Scholarships
                            </label>
                            <button 
                                type="submit" 
                                className="btn btn-primary w-full py-3 rounded-lg font-bold text-white transition-transform active:scale-95"
                                disabled={loading}
                            >
                                {loading ? 'Analyzing...' : 'Get Recommendations'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Results Section */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[var(--color-primary)]"></div>
                    </div>
                ) : hasSearched && results.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                        <p className="text-5xl mb-4">🔍</p>
                        <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Matches Found</h3>
                        <p className="text-gray-500">Try adjusting your budget or broadening your search criteria.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {results.map((uni, i) => (
                            <motion.div 
                                key={uni._id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col"
                            >
                                {/* Match Score Banner */}
                                <div className="bg-gradient-to-r from-emerald-500 to-teal-500 py-3 px-5 flex justify-between items-center text-white">
                                    <span className="font-bold tracking-wide">Match Score</span>
                                    <div className="bg-white text-teal-600 px-3 py-1 rounded-full font-black text-lg shadow-sm">
                                        {uni.score}%
                                    </div>
                                </div>
                                
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center p-2 shadow-sm overflow-hidden shrink-0 border border-gray-200">
                                            {uni.logo ? (
                                                <img src={uni.logo} alt={uni.name} className="w-full h-full object-contain" />
                                            ) : (
                                                <HiOutlineAcademicCap size={32} className="text-gray-400" />
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800 line-clamp-2 leading-tight">
                                                {uni.name}
                                            </h3>
                                            <p className="text-sm text-gray-500 flex items-center gap-1 mt-1 font-medium">
                                                <HiOutlineLocationMarker className="text-[var(--color-primary)]" />
                                                {uni.country}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-6 bg-gray-50 p-4 rounded-xl">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600 flex items-center gap-2">
                                                <HiOutlineStar className="text-yellow-500" size={18} /> Ranking
                                            </span>
                                            <span className="font-bold text-gray-800">
                                                {uni.ranking ? `#${uni.ranking}` : 'N/A'}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600 flex items-center gap-2">
                                                <HiOutlineCurrencyDollar className="text-green-600" size={18} /> Tuition
                                            </span>
                                            <span className="font-bold text-gray-800">
                                                ${uni.tuitionFees?.toLocaleString() || 'N/A'}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600 flex items-center gap-2">
                                                <HiOutlineAcademicCap className="text-blue-500" size={18} /> Scholarship
                                            </span>
                                            <span className="font-bold">
                                                {uni.scholarshipAvailable ? (
                                                    <span className="text-emerald-600 flex items-center gap-1"><HiCheckCircle /> Available</span>
                                                ) : (
                                                    <span className="text-gray-400">Unavailable</span>
                                                )}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-auto">
                                        <Link 
                                            to={`/universities/${uni._id}`}
                                            className="block w-full py-3 text-center rounded-xl bg-gray-100 text-gray-800 font-bold hover:bg-[var(--color-primary)] hover:text-white transition-colors duration-300"
                                        >
                                            View Details & Apply
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SmartRecommendation;

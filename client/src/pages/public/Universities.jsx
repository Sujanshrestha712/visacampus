import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineSearch, HiOutlineFilter, HiOutlineX, HiOutlineLocationMarker, HiOutlineAcademicCap, HiOutlineCurrencyDollar } from 'react-icons/hi';
import { universityAPI } from '../../services/api';

const Universities = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [universities, setUniversities] = useState([]);
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalPages, setTotalPages] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({
        search: searchParams.get('search') || '',
        country: searchParams.get('country') || '',
        course: searchParams.get('course') || '',
        scholarships: searchParams.get('scholarships') || '',
        page: parseInt(searchParams.get('page')) || 1,
    });

    useEffect(() => {
        universityAPI.getCountries().then(r => setCountries(r.data.countries)).catch(() => { });
    }, []);

    useEffect(() => {
        fetchUniversities();
    }, [filters.page, filters.country]);

    const fetchUniversities = async () => {
        setLoading(true);
        try {
            const params = {};
            if (filters.search) params.search = filters.search;
            if (filters.country) params.country = filters.country;
            if (filters.course) params.course = filters.course;
            if (filters.scholarships) params.scholarships = filters.scholarships;
            params.page = filters.page;
            params.limit = 9;

            const { data } = await universityAPI.getAll(params);
            setUniversities(data.universities);
            setTotalPages(data.totalPages);
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        setFilters({ ...filters, page: 1 });
        fetchUniversities();
    };

    const clearFilters = () => {
        setFilters({ search: '', country: '', course: '', scholarships: '', page: 1 });
        setSearchParams({});
        setTimeout(fetchUniversities, 100);
    };

    const courses = ['Computer Science', 'Business', 'Engineering', 'Medicine', 'Law', 'Arts', 'Science', 'Education'];

    return (
        <div className="bg-gray-50/50 min-h-screen pb-20">
            {/* Hero */}
            <section className="page-hero relative overflow-hidden" style={{ background: 'var(--gradient-secondary)' }}>
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
                <div className="container relative z-10 text-center">
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)', color: 'white' }}>
                        Find Your Dream University
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
                        Search from 500+ partner universities across 25+ countries
                    </motion.p>

                    {/* Search Bar */}
                    <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        onSubmit={handleSearch}
                        className="max-w-2xl mx-auto flex bg-white rounded-xl overflow-hidden shadow-xl">
                        <div className="flex-1 flex items-center px-4 gap-3">
                            <HiOutlineSearch className="text-gray-400 shrink-0" size={22} />
                            <input
                                type="text"
                                placeholder="Search by university name, country, or course..."
                                value={filters.search}
                                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                                className="w-full py-4 outline-none text-gray-800"
                            />
                        </div>
                        <button type="submit" className="btn btn-primary rounded-none px-8">Search</button>
                    </motion.form>
                </div>
            </section>

            {/* Filters + Results */}
            <section className="section-padding">
                <div className="container mx-auto max-w-7xl">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Filters Sidebar */}
                        <div className={`lg:w-64 shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sticky top-24">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-semibold text-[var(--color-secondary-dark)]">Filters</h3>
                                    <button onClick={clearFilters} className="text-xs text-[var(--color-primary)] hover:underline">Clear All</button>
                                </div>

                                {/* Country Filter */}
                                <div className="mb-5">
                                    <label className="form-label">Country</label>
                                    <select
                                        value={filters.country}
                                        onChange={(e) => setFilters({ ...filters, country: e.target.value, page: 1 })}
                                        className="form-input text-sm"
                                    >
                                        <option value="">All Countries</option>
                                        {countries.map((c) => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>

                                {/* Course Filter */}
                                <div className="mb-5">
                                    <label className="form-label">Course</label>
                                    <select
                                        value={filters.course}
                                        onChange={(e) => setFilters({ ...filters, course: e.target.value })}
                                        className="form-input text-sm"
                                    >
                                        <option value="">All Courses</option>
                                        {courses.map((c) => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>

                                {/* Scholarships */}
                                <div className="mb-5">
                                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={filters.scholarships === 'true'}
                                            onChange={(e) => setFilters({ ...filters, scholarships: e.target.checked ? 'true' : '' })}
                                            className="w-4 h-4 accent-[var(--color-primary)]"
                                        />
                                        Scholarships Available
                                    </label>
                                </div>

                                <button onClick={() => { setFilters({ ...filters, page: 1 }); fetchUniversities(); }}
                                    className="btn btn-primary w-full btn-sm">Apply Filters</button>
                            </div>
                        </div>

                        {/* Mobile Filter Toggle */}
                        <button
                            className="lg:hidden btn btn-outline btn-sm flex items-center gap-2"
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <HiOutlineFilter /> {showFilters ? 'Hide Filters' : 'Show Filters'}
                        </button>

                        {/* Results */}
                        <div className="flex-1">
                            {/* Active Filters */}
                            {(filters.country || filters.course || filters.scholarships) && (
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {filters.country && (
                                        <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                                            {filters.country}
                                            <HiOutlineX className="cursor-pointer" onClick={() => setFilters({ ...filters, country: '' })} />
                                        </span>
                                    )}
                                    {filters.course && (
                                        <span className="inline-flex items-center gap-1 text-xs bg-orange-50 text-orange-700 px-3 py-1 rounded-full">
                                            {filters.course}
                                            <HiOutlineX className="cursor-pointer" onClick={() => setFilters({ ...filters, course: '' })} />
                                        </span>
                                    )}
                                </div>
                            )}

                            {loading ? (
                                <div className="flex justify-center py-20">
                                    <div className="spinner" />
                                </div>
                            ) : universities.length === 0 ? (
                                <div className="text-center py-20">
                                    <p className="text-4xl mb-4">🏫</p>
                                    <h3 className="text-xl font-semibold text-gray-700 mb-2">No Universities Found</h3>
                                    <p className="text-gray-500 mb-4">Try adjusting your filters or search terms</p>
                                    <button onClick={clearFilters} className="btn btn-outline btn-sm">Clear Filters</button>
                                </div>
                            ) : (
                                <>
                                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                                        {universities.map((uni, i) => (
                                            <motion.div key={uni._id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: i * 0.05 }}>
                                                <Link to={`/universities/${uni._id}`} className="card block group h-full">
                                                    <div className="h-2 w-full" style={{ background: 'var(--gradient-primary)' }} />
                                                    <div className="p-5">
                                                        <div className="flex items-start justify-between mb-3">
                                                            <div>
                                                                <h3 className="font-semibold text-[var(--color-secondary-dark)] group-hover:text-[var(--color-primary)] transition-colors">
                                                                    {uni.name}
                                                                </h3>
                                                                <p className="text-sm text-gray-400 flex items-center gap-1">
                                                                    <HiOutlineLocationMarker size={14} />
                                                                    {uni.city}, {uni.country}
                                                                </p>
                                                            </div>
                                                            {uni.ranking && (
                                                                <span className="text-xs bg-orange-100 text-[var(--color-primary-dark)] px-2 py-1 rounded-full font-semibold whitespace-nowrap">
                                                                    #{uni.ranking}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{uni.description}</p>
                                                        <div className="flex flex-wrap gap-1 mb-3">
                                                            {uni.courses?.slice(0, 3).map((c, j) => (
                                                                <span key={j} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{c}</span>
                                                            ))}
                                                            {uni.courses?.length > 3 && (
                                                                <span className="text-xs text-gray-400">+{uni.courses.length - 3} more</span>
                                                            )}
                                                        </div>
                                                        <div className="flex items-center justify-between text-sm pt-3 border-t border-gray-100">
                                                            <span className="text-gray-500">
                                                                {uni.fees?.currency} {uni.fees?.min?.toLocaleString()} - {uni.fees?.max?.toLocaleString()}
                                                            </span>
                                                            {uni.scholarships?.available && (
                                                                <span className="text-green-600 text-xs font-medium">🎓 Scholarships</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </Link>
                                            </motion.div>
                                        ))}
                                    </div>

                                    {/* Pagination */}
                                    {totalPages > 1 && (
                                        <div className="flex justify-center gap-2 mt-8">
                                            {Array.from({ length: totalPages }, (_, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() => setFilters({ ...filters, page: i + 1 })}
                                                    className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${filters.page === i + 1
                                                            ? 'bg-[var(--color-primary)] text-white'
                                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                        }`}
                                                >
                                                    {i + 1}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Universities;

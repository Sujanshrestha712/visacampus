import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    HiOutlineLocationMarker, HiOutlineAcademicCap, HiOutlineCurrencyDollar,
    HiOutlineGlobe, HiOutlineCalendar, HiOutlineStar, HiOutlineChevronLeft,
    HiOutlineCheckCircle
} from 'react-icons/hi';
import { universityAPI } from '../../services/api';

const UniversityDetail = () => {
    const { id } = useParams();
    const [university, setUniversity] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUniversity = async () => {
            try {
                const { data } = await universityAPI.getById(id);
                setUniversity(data.university);
            } catch (err) {
                console.error(err);
            }
            setLoading(false);
        };
        fetchUniversity();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20 bg-gray-50/50">
                <div className="spinner" />
            </div>
        );
    }

    if (!university) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <div className="text-center">
                    <p className="text-4xl mb-4">😕</p>
                    <h2 className="text-2xl font-bold mb-2">University Not Found</h2>
                    <Link to="/universities" className="btn btn-primary mt-4">Browse Universities</Link>
                </div>
            </div>
        );
    }

    const uni = university;

    return (
        <div>
            {/* Hero */}
            <section className="pt-28 pb-12 px-4" style={{ background: 'var(--gradient-secondary)' }}>
                <div className="container mx-auto max-w-7xl">
                    <Link to="/universities" className="inline-flex items-center gap-1 text-gray-300 hover:text-white mb-6 text-sm">
                        <HiOutlineChevronLeft /> Back to Universities
                    </Link>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row items-start gap-6">
                        <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center text-3xl font-bold text-white shrink-0">
                            {uni.logo ? <img src={uni.logo} alt={uni.name} className="w-full h-full object-contain rounded-2xl" /> : uni.name[0]}
                        </div>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-display)', color: 'white' }}>
                                {uni.name}
                            </h1>
                            <div className="flex flex-wrap items-center gap-4 text-gray-300">
                                <span className="flex items-center gap-1"><HiOutlineLocationMarker /> {uni.city}, {uni.country}</span>
                                {uni.ranking && <span className="flex items-center gap-1"><HiOutlineStar /> World Ranking: #{uni.ranking}</span>}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Content */}
            <section className="section-padding">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-6 md:p-8">
                                <h2 className="text-xl font-semibold mb-4 text-[var(--color-secondary-dark)]">About the University</h2>
                                <p className="text-gray-600 leading-relaxed">{uni.description}</p>
                            </motion.div>

                            {/* Courses */}
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6 md:p-8">
                                <h2 className="text-xl font-semibold mb-4 text-[var(--color-secondary-dark)] flex items-center gap-2">
                                    <HiOutlineAcademicCap className="text-[var(--color-primary)]" /> Available Courses
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {uni.courses?.map((course, i) => (
                                        <span key={i} className="px-4 py-2 bg-blue-50 text-[var(--color-secondary)] rounded-full text-sm font-medium">
                                            {course}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Requirements */}
                            {uni.requirements && (
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-6 md:p-8">
                                    <h2 className="text-xl font-semibold mb-4 text-[var(--color-secondary-dark)]">Admission Requirements</h2>
                                    <p className="text-gray-600 leading-relaxed">{uni.requirements}</p>
                                </motion.div>
                            )}

                            {/* Scholarships */}
                            {uni.scholarships?.available && (
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                                    className="card p-6 md:p-8 border-l-4 border-green-500">
                                    <h2 className="text-xl font-semibold mb-4 text-[var(--color-secondary-dark)]">🎓 Scholarship Opportunities</h2>
                                    <p className="text-gray-600 leading-relaxed">{uni.scholarships.details}</p>
                                </motion.div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Quick Facts */}
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
                                <h3 className="font-semibold mb-4 text-[var(--color-secondary-dark)]">Quick Facts</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-orange-50">
                                            <HiOutlineLocationMarker className="text-[var(--color-primary)]" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400">Location</p>
                                            <p className="text-sm font-medium">{uni.city}, {uni.country}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-50">
                                            <HiOutlineCurrencyDollar className="text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400">Tuition Fees (per year)</p>
                                            <p className="text-sm font-medium">{uni.fees?.currency} {uni.fees?.min?.toLocaleString()} - {uni.fees?.max?.toLocaleString()}</p>
                                        </div>
                                    </div>
                                    {uni.ranking && (
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-yellow-50">
                                                <HiOutlineStar className="text-yellow-600" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400">World Ranking</p>
                                                <p className="text-sm font-medium">#{uni.ranking}</p>
                                            </div>
                                        </div>
                                    )}
                                    {uni.intake?.length > 0 && (
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-green-50">
                                                <HiOutlineCalendar className="text-green-600" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400">Intake Months</p>
                                                <p className="text-sm font-medium">{uni.intake.join(', ')}</p>
                                            </div>
                                        </div>
                                    )}
                                    {uni.website && (
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-purple-50">
                                                <HiOutlineGlobe className="text-purple-600" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400">Website</p>
                                                <a href={uni.website} target="_blank" rel="noreferrer" className="text-sm font-medium text-[var(--color-primary)] hover:underline">
                                                    Visit Website ↗
                                                </a>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </motion.div>

                            {/* Apply CTA */}
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                                className="card p-6 text-center" style={{ background: 'var(--gradient-primary)' }}>
                                <h3 className="text-xl font-bold text-white mb-2" style={{ color: 'white' }}>Interested in {uni.name}?</h3>
                                <p className="text-white/80 text-sm mb-4">Get free guidance on admission and visa process</p>
                                <Link to="/contact" className="btn btn-white w-full">Apply Now</Link>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default UniversityDetail;

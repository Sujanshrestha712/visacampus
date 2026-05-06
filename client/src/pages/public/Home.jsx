import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import {
    HiOutlineAcademicCap, HiOutlineGlobe, HiOutlineDocumentText,
    HiOutlineShieldCheck, HiOutlineStar, HiOutlineUserGroup,
    HiOutlineChevronRight, HiOutlineLocationMarker
} from 'react-icons/hi';
import { carouselAPI, universityAPI, testimonialAPI } from '../../services/api';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] } })
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const popIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

const Home = () => {
    const [carousels, setCarousels] = useState([
        // {
        //     title: "Study in the UK",
        //     subtitle: "Study in the UK with Visa Campus",
        //     ctaText: "Explore Universities",
        //     ctaLink: "/universities",
        //     image: "https://images.unsplash.com/photo-1523050866004-27d93f4cf3a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
        // }, {
        //     title: "Study in the US",
        //     subtitle: "Study in the US with Visa Campus",
        //     ctaText: "Explore Universities",
        //     ctaLink: "/universities",
        //     image: "https://images.unsplash.com/photo-1523050866004-27d93f4cf3a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
        // }, {
        //     title: "Study in Canada",
        //     subtitle: "Study in Canada with Visa Campus",
        //     ctaText: "Explore Universities",
        //     ctaLink: "/universities",
        //     image: "https://images.unsplash.com/photo-1523050866004-27d93f4cf3a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
        // }
    ]);
    const [universities, setUniversities] = useState([]);
    const [testimonials, setTestimonials] = useState([]);

    useEffect(() => {
        carouselAPI.getAll().then(r => setCarousels(r.data.carousels)).catch(() => { });
        universityAPI.getAll({ featured: true, limit: 6 }).then(r => setUniversities(r.data.universities)).catch(() => { });
        testimonialAPI.getAll().then(r => setTestimonials(r.data.testimonials)).catch(() => { });
    }, []);

    const services = [
        { icon: HiOutlineAcademicCap, title: 'University Selection', desc: 'Expert guidance to find the perfect university matching your goals and budget.' },
        { icon: HiOutlineDocumentText, title: 'Visa Processing', desc: 'End-to-end visa application support with high success rates across all countries.' },
        { icon: HiOutlineGlobe, title: 'Test Preparation', desc: 'Comprehensive coaching for IELTS, TOEFL, GRE, GMAT, and SAT exams.' },
        { icon: HiOutlineShieldCheck, title: 'Scholarship Guidance', desc: 'Identify and apply for scholarships to reduce your education costs significantly.' },
        { icon: HiOutlineStar, title: 'SOP & Documentation', desc: 'Professional assistance with Statement of Purpose, LORs, and all application documents.' },
        { icon: HiOutlineUserGroup, title: 'Pre-Departure Support', desc: 'Complete orientation including accommodation, banking, and travel arrangements.' },
    ];

    const countries = [
        { name: 'United Kingdom', flag: '🇬🇧', unis: '150+', color: '#1E3A5F' },
        { name: 'United States', flag: '🇺🇸', unis: '200+', color: '#B91C1C' },
        { name: 'Canada', flag: '🇨🇦', unis: '100+', color: '#DC2626' },
        { name: 'Australia', flag: '🇦🇺', unis: '80+', color: '#1D4ED8' },
        { name: 'Germany', flag: '🇩🇪', unis: '60+', color: '#374151' },
        { name: 'Singapore', flag: '🇸🇬', unis: '30+', color: '#DC2626' },
    ];

    const stats = [
        { value: '10,000+', label: 'Students Placed' },
        { value: '500+', label: 'Partner Universities' },
        { value: '25+', label: 'Countries' },
        { value: '98%', label: 'Visa Success Rate' },
    ];

    return (
        <div className="bg-white">
            {/* ===== HERO SECTION ===== */}
            <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 bg-[var(--color-secondary-dark)]">
                    <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} />
                    <div className="absolute inset-0 opacity-10" style={{
                        backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(249,115,22,0.3) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(249,115,22,0.2) 0%, transparent 50%)'
                    }} />
                </div>

                {/* Carousel Content */}
                {carousels.length > 0 ? (
                    <Swiper
                        modules={[Autoplay, Pagination, EffectFade]}
                        effect="fade"
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        pagination={{ clickable: true }}
                        className="w-full h-full"
                    >
                        {carousels.map((slide, idx) => (
                            <SwiperSlide key={idx}>
                                <div className="h-full flex items-center">
                                    <div className="container mx-auto max-w-7xl px-4 relative z-10">
                                        <motion.div
                                            initial="hidden"
                                            animate="visible"
                                            className="max-w-2xl"
                                        >
                                            <motion.h1
                                                variants={fadeUp}
                                                custom={0}
                                                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
                                                style={{ fontFamily: 'var(--font-display)' }}
                                            >
                                                {slide.title}
                                            </motion.h1>
                                            <motion.p
                                                variants={fadeUp}
                                                custom={1}
                                                className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed"
                                            >
                                                {slide.subtitle}
                                            </motion.p>
                                            <motion.div variants={fadeUp} custom={2} className="flex flex-wrap gap-4">
                                                <Link to={slide.ctaLink} className="btn btn-primary btn-lg">
                                                    {slide.ctaText} <HiOutlineChevronRight />
                                                </Link>
                                                <Link to="/universities" className="btn btn-outline border-white text-white hover:bg-white hover:text-[var(--color-secondary)] btn-lg">
                                                    Explore Universities
                                                </Link>
                                            </motion.div>
                                        </motion.div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                ) : (
                    <div className="container mx-auto max-w-7xl px-4 relative z-10">
                        <motion.div initial="hidden" animate="visible" className="max-w-2xl">
                            <motion.h1 variants={fadeUp} custom={0}
                                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
                                style={{ fontFamily: 'var(--font-display)' }}>
                                Your Gateway to World-Class Education
                            </motion.h1>
                            <motion.p variants={fadeUp} custom={1} className="text-lg md:text-xl text-gray-300 mb-8">
                                Study abroad with expert guidance from Visa Campus. We help you choose the right university and navigate the visa process.
                            </motion.p>
                            <motion.div variants={fadeUp} custom={2} className="flex flex-wrap gap-4">
                                <Link to="/contact" className="btn btn-primary btn-lg">Get Started <HiOutlineChevronRight /></Link>
                                <Link to="/universities" className="btn btn-outline border-white text-white hover:bg-white hover:text-[var(--color-secondary)] btn-lg">
                                    Explore Universities
                                </Link>
                            </motion.div>
                        </motion.div>
                    </div>
                )}

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
                        <div className="w-1.5 h-3 bg-white/60 rounded-full mt-2 animate-bounce" />
                    </div>
                </div>
            </section>

            {/* ===== STATS BAR ===== */}
            <section className="py-8 bg-white shadow-md relative z-10 -mt-1">
                <div className="container mx-auto max-w-7xl px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center"
                            >
                                <p className="text-3xl md:text-4xl font-bold" style={{ color: 'var(--color-primary)' }}>
                                    {stat.value}
                                </p>
                                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== ABOUT SNIPPET ===== */}
            <section className="section-padding bg-gray-50">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-primary)' }}>
                                About Visa Campus
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6 text-[var(--color-secondary-dark)]" style={{ fontFamily: 'var(--font-display)' }}>
                                Trusted by Thousands of Students Worldwide
                            </h2>
                            <p className="text-gray-600 mb-4 leading-relaxed">
                                With over a decade of experience, Visa Campus has helped more than 10,000 students achieve their dreams of studying abroad. Our team of certified counselors provides personalized guidance at every step.
                            </p>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                From university selection to visa processing, test preparation to pre-departure orientation — we're your one-stop solution for international education.
                            </p>
                            <Link to="/about" className="btn btn-primary">
                                Learn More <HiOutlineChevronRight />
                            </Link>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-[var(--color-secondary)] to-[var(--color-secondary-dark)] p-8 text-white">
                                <div className="grid grid-cols-2 gap-6">
                                    {stats.map((stat, i) => (
                                        <div key={i} className="text-center p-4 rounded-xl bg-white/10">
                                            <p className="text-2xl font-bold text-[var(--color-primary)]">{stat.value}</p>
                                            <p className="text-xs mt-1 text-gray-300">{stat.label}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 p-4 rounded-xl bg-white/10 text-center">
                                    <p className="text-lg font-semibold">🏆 Award-Winning Consultancy</p>
                                    <p className="text-sm text-gray-300 mt-1">Recognized as Best Education Consultancy 2025</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ===== SERVICES ===== */}
            <section className="section-padding">
                <div className="container mx-auto max-w-7xl">
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                        <p className="text-center text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-primary)' }}>What We Offer</p>
                        <h2 className="section-title">Our Services</h2>
                        <p className="section-subtitle">Comprehensive support for every step of your study abroad journey</p>
                    </motion.div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="card p-6 group cursor-pointer"
                            >
                                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-colors"
                                    style={{ background: 'rgba(249,115,22,0.1)' }}>
                                    <service.icon className="text-[var(--color-primary)] group-hover:scale-110 transition-transform" size={28} />
                                </div>
                                <h3 className="text-xl font-semibold mb-2 text-[var(--color-secondary-dark)]">{service.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== COUNTRIES ===== */}
            <section className="section-padding bg-gray-50">
                <div className="container mx-auto max-w-7xl">
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                        <p className="text-center text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-primary)' }}>Popular Destinations</p>
                        <h2 className="section-title">Study in Your Dream Country</h2>
                        <p className="section-subtitle">Explore top study destinations with world-class universities and excellent career opportunities</p>
                    </motion.div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {countries.map((country, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                            >
                                <Link
                                    to={`/universities?country=${encodeURIComponent(country.name)}`}
                                    className="card p-5 text-center group block"
                                >
                                    <span className="text-4xl block mb-3">{country.flag}</span>
                                    <h3 className="font-semibold text-sm text-[var(--color-secondary-dark)] mb-1">{country.name}</h3>
                                    <p className="text-xs text-gray-400">{country.unis} Universities</p>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== FEATURED UNIVERSITIES ===== */}
            {universities.length > 0 && (
                <section className="section-padding">
                    <div className="container mx-auto max-w-7xl">
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                            <p className="text-center text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-primary)' }}>Featured Institutions</p>
                            <h2 className="section-title">Top Universities</h2>
                            <p className="section-subtitle">Partnered with world-renowned institutions to give you the best education</p>
                        </motion.div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {universities.slice(0, 6).map((uni, i) => (
                                <motion.div
                                    key={uni._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link to={`/universities/${uni._id}`} className="card block group">
                                        <div className="h-3 w-full" style={{ background: 'var(--gradient-primary)' }} />
                                        <div className="p-5">
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <h3 className="font-semibold text-[var(--color-secondary-dark)] group-hover:text-[var(--color-primary)] transition-colors">
                                                        {uni.name}
                                                    </h3>
                                                    <p className="text-sm text-gray-400">{uni.city}, {uni.country}</p>
                                                </div>
                                                {uni.ranking && (
                                                    <span className="text-xs bg-orange-100 text-[var(--color-primary-dark)] px-2 py-1 rounded-full font-semibold">
                                                        #{uni.ranking}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex flex-wrap gap-1 mb-3">
                                                {uni.courses?.slice(0, 3).map((c, j) => (
                                                    <span key={j} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{c}</span>
                                                ))}
                                            </div>
                                            <div className="flex items-center justify-between text-sm">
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
                        <div className="text-center mt-8">
                            <Link to="/universities" className="btn btn-outline">View All Universities</Link>
                        </div>
                    </div>
                </section>
            )}

            {/* ===== TESTIMONIALS ===== */}
            {testimonials.length > 0 && (
                <section className="section-padding" style={{ background: 'var(--gradient-secondary)' }}>
                    <div className="container mx-auto max-w-7xl">
                        <p className="text-center text-sm font-semibold uppercase tracking-wider mb-2 text-orange-300">Success Stories</p>
                        <h2 className="section-title text-white" style={{ color: 'white' }}>What Our Students Say</h2>
                        <p className="section-subtitle text-gray-300" style={{ color: '#CBD5E1' }}>Real experiences from students who achieved their dreams with Visa Campus</p>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                            {testimonials.slice(0, 3).map((t, i) => (
                                <motion.div
                                    key={t._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
                                >
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(t.rating)].map((_, j) => (
                                            <HiOutlineStar key={j} className="text-yellow-400 fill-yellow-400" size={18} />
                                        ))}
                                    </div>
                                    <p className="text-white/90 text-sm leading-relaxed mb-4">"{t.message}"</p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white font-bold text-sm">
                                            {t.name[0]}
                                        </div>
                                        <div>
                                            <p className="text-white font-semibold text-sm">{t.name}</p>
                                            <p className="text-gray-400 text-xs">{t.university} • {t.country}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ===== CTA ===== */}
            <section className="section-padding bg-gray-50">
                <div className="container mx-auto max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center rounded-3xl p-10 md:p-16"
                        style={{ background: 'var(--gradient-primary)' }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)', color: 'white' }}>
                            Ready to Start Your Journey?
                        </h2>
                        <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
                            Book a free consultation with our expert counselors and take the first step towards your dream education abroad.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link to="/contact" className="btn btn-white btn-lg">Book Free Consultation</Link>
                            <Link to="/universities" className="btn border-2 border-white text-white hover:bg-white hover:text-[var(--color-primary)] btn-lg">
                                Browse Universities
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;

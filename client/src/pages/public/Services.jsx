import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    HiOutlineAcademicCap, HiOutlineDocumentText, HiOutlineGlobe,
    HiOutlineShieldCheck, HiOutlineStar, HiOutlineUserGroup,
    HiOutlineChatAlt, HiOutlineCurrencyDollar, HiOutlineChevronRight
} from 'react-icons/hi';

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const popIn = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

const Services = () => {
    const services = [
        {
            icon: HiOutlineAcademicCap, title: 'University Selection & Admission',
            desc: 'We analyze your academic profile, career goals, and budget to recommend the best-fit universities. Our experts guide you through the entire admission process.',
            features: ['Profile assessment', 'University shortlisting', 'Application review', 'Admission follow-up']
        },
        {
            icon: HiOutlineDocumentText, title: 'Visa Assistance',
            desc: 'Our visa experts have an outstanding 98% success rate. We prepare your documentation, conduct mock interviews, and ensure a smooth visa process.',
            features: ['Document preparation', 'Financial guidance', 'Mock interviews', 'Application tracking']
        },
        {
            icon: HiOutlineGlobe, title: 'Test Preparation',
            desc: 'Comprehensive coaching for all major standardized tests with experienced trainers, study materials, and practice tests.',
            features: ['IELTS & TOEFL', 'GRE & GMAT', 'SAT & ACT', 'PTE Academic']
        },
        {
            icon: HiOutlineCurrencyDollar, title: 'Scholarship Guidance',
            desc: 'We help identify and apply for merit-based and need-based scholarships, potentially saving you thousands on your education.',
            features: ['Scholarship matching', 'Application support', 'Essay guidance', 'Financial aid planning']
        },
        {
            icon: HiOutlineStar, title: 'SOP & Documentation',
            desc: 'Our professional writers craft compelling Statements of Purpose and ensure all your documents meet university standards.',
            features: ['SOP writing', 'LOR guidance', 'CV/Resume', 'Portfolio review']
        },
        {
            icon: HiOutlineUserGroup, title: 'Pre-Departure Support',
            desc: 'Comprehensive orientation to prepare you for life abroad — from accommodation to banking to cultural adjustment.',
            features: ['Accommodation help', 'Travel insurance', 'Banking setup', 'Cultural orientation']
        },
        {
            icon: HiOutlineChatAlt, title: 'Career Counseling',
            desc: 'Expert guidance on choosing the right course and career path based on global job market trends and your interests.',
            features: ['Career assessment', 'Industry insights', 'Course mapping', 'Job market analysis']
        },
        {
            icon: HiOutlineShieldCheck, title: 'Post-Arrival Assistance',
            desc: 'Our support doesn\'t end at the airport. We help you settle in, connect with alumni, and navigate your new environment.',
            features: ['Airport pickup', 'Alumni network', 'Emergency support', 'Part-time job guidance']
        }
    ];

    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="page-hero relative overflow-hidden" style={{ background: 'var(--gradient-secondary)' }}>
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
                <div className="container relative z-10 text-center">
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-orange-400 text-sm font-bold uppercase tracking-wider mb-4">
                        Our Services
                    </motion.p>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)', color: 'white' }}>
                        Everything You Need to Study Abroad
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-gray-300 text-lg max-w-2xl mx-auto">
                        From your first consultation to settling in abroad — we provide end-to-end support
                    </motion.p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="section-padding">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid md:grid-cols-2 gap-8">
                        {services.map((service, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="card p-6 md:p-8 flex flex-col md:flex-row gap-5 group"
                            >
                                <div className="w-14 h-14 shrink-0 rounded-xl flex items-center justify-center" style={{ background: 'rgba(249,115,22,0.1)' }}>
                                    <service.icon className="text-[var(--color-primary)] group-hover:scale-110 transition-transform" size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2 text-[var(--color-secondary-dark)]">{service.title}</h3>
                                    <p className="text-gray-500 text-sm mb-4 leading-relaxed">{service.desc}</p>
                                    <ul className="grid grid-cols-2 gap-2">
                                        {service.features.map((f, j) => (
                                            <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                                                <span className="text-[var(--color-primary)]">✓</span> {f}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="section-padding bg-gray-50">
                <div className="container mx-auto max-w-7xl">
                    <p className="text-center text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-primary)' }}>How It Works</p>
                    <h2 className="section-title">Your Journey With Us</h2>
                    <p className="section-subtitle">Simple, transparent, and efficient — from consultation to campus</p>
                    <div className="grid md:grid-cols-4 gap-6 mt-8">
                        {[
                            { step: '01', title: 'Free Consultation', desc: 'Meet with our expert counselors to discuss your goals.' },
                            { step: '02', title: 'Plan & Apply', desc: 'We help you choose universities and submit applications.' },
                            { step: '03', title: 'Visa & Prep', desc: 'Visa processing, test prep, and documentation support.' },
                            { step: '04', title: 'Fly & Thrive', desc: 'Pre-departure orientation and ongoing support abroad.' },
                        ].map((item, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                                className="text-center relative">
                                <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-xl font-bold text-white"
                                    style={{ background: 'var(--gradient-primary)' }}>
                                    {item.step}
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-[var(--color-secondary-dark)]">{item.title}</h3>
                                <p className="text-sm text-gray-500">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding">
                <div className="container mx-auto max-w-7xl text-center">
                    <div className="rounded-3xl p-10 md:p-14" style={{ background: 'var(--gradient-primary)' }}>
                        <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)', color: 'white' }}>
                            Ready to Get Started?
                        </h2>
                        <p className="text-white/90 mb-6 max-w-lg mx-auto">
                            Our first consultation is completely free. Let us help you take the first step towards your dream education.
                        </p>
                        <Link to="/contact" className="btn btn-white btn-lg">
                            Book Free Consultation <HiOutlineChevronRight />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;

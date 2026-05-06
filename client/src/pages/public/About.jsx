import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiOutlineAcademicCap, HiOutlineGlobe, HiOutlineHeart, HiOutlineLightBulb, HiOutlineShieldCheck, HiOutlineUserGroup, HiOutlineChevronRight } from 'react-icons/hi';

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const popIn = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

const About = () => {
    const values = [
        { icon: HiOutlineHeart, title: 'Student First', desc: 'Every decision we make is centered around our students\' success and happiness.' },
        { icon: HiOutlineShieldCheck, title: 'Integrity', desc: 'Transparent processes and honest guidance — no hidden costs, no false promises.' },
        { icon: HiOutlineLightBulb, title: 'Excellence', desc: 'We continuously improve our services to deliver the best educational consultancy.' },
        { icon: HiOutlineGlobe, title: 'Global Reach', desc: 'Strong partnerships with 500+ universities across 25+ countries worldwide.' },
    ];

    const team = [
        { name: 'Rajesh Kumar', role: 'Founder & CEO', desc: '15+ years in international education consulting' },
        { name: 'Sita Devi', role: 'Head of Counseling', desc: 'IELTS trainer & certified education counselor' },
        { name: 'Amit Sharma', role: 'Visa Expert', desc: 'Specialized in UK, USA, and Canada visas' },
        { name: 'Priya Adhikari', role: 'Student Relations', desc: 'Ensuring student satisfaction at every step' },
    ];

    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="page-hero relative overflow-hidden" style={{ background: 'var(--gradient-secondary)' }}>
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
                <div className="container relative z-10 text-center">
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-orange-400 text-sm font-bold uppercase tracking-wider mb-4">
                        Discover Our Story
                    </motion.p>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)', color: 'white' }}>
                        Empowering Dreams Through Education
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-gray-300 text-lg max-w-2xl mx-auto">
                        Since 2010, Visa Campus has been the trusted partner for thousands of students seeking world-class education abroad.
                    </motion.p>
                </div>
            </section>

            {/* Story */}
            <section className="section-padding">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-primary)' }}>Our Story</span>
                            <h2 className="text-3xl font-bold mt-2 mb-6 text-[var(--color-secondary-dark)]" style={{ fontFamily: 'var(--font-display)' }}>
                                From a Small Office to a Leading Consultancy
                            </h2>
                            <p className="text-gray-600 mb-4 leading-relaxed">
                                Visa Campus was founded in 2010 with a simple mission: to make quality international education accessible to every ambitious student. What started as a small office in Kathmandu has now grown into one of the most trusted educational consultancies in the region.
                            </p>
                            <p className="text-gray-600 mb-4 leading-relaxed">
                                Our team of certified counselors, visa experts, and academic advisors work tirelessly to ensure that every student finds the right university, secures their visa, and is well-prepared for their journey abroad.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                We take pride in our 98% visa success rate and the lasting relationships we build with our students, who often return to share their success stories and recommend us to others.
                            </p>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <div className="rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-orange-50 to-blue-50 p-8">
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                                        <div className="text-3xl">🏢</div>
                                        <div>
                                            <p className="font-semibold text-[var(--color-secondary-dark)]">Founded in 2010</p>
                                            <p className="text-sm text-gray-500">Kathmandu, Nepal</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                                        <div className="text-3xl">🎓</div>
                                        <div>
                                            <p className="font-semibold text-[var(--color-secondary-dark)]">10,000+ Students</p>
                                            <p className="text-sm text-gray-500">Successfully placed worldwide</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                                        <div className="text-3xl">🌍</div>
                                        <div>
                                            <p className="font-semibold text-[var(--color-secondary-dark)]">25+ Countries</p>
                                            <p className="text-sm text-gray-500">Global university network</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                                        <div className="text-3xl">⭐</div>
                                        <div>
                                            <p className="font-semibold text-[var(--color-secondary-dark)]">98% Visa Success</p>
                                            <p className="text-sm text-gray-500">Industry-leading approval rate</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section-padding bg-gray-50">
                <div className="container mx-auto max-w-7xl">
                    <p className="text-center text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-primary)' }}>Our Values</p>
                    <h2 className="section-title">What Drives Us</h2>
                    <p className="section-subtitle">Core principles that guide everything we do</p>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((v, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                                className="card p-6 text-center">
                                <div className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center" style={{ background: 'rgba(249,115,22,0.1)' }}>
                                    <v.icon className="text-[var(--color-primary)]" size={28} />
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-[var(--color-secondary-dark)]">{v.title}</h3>
                                <p className="text-sm text-gray-500">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section-padding">
                <div className="container mx-auto max-w-7xl">
                    <p className="text-center text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-primary)' }}>Our Team</p>
                    <h2 className="section-title">Meet Our Experts</h2>
                    <p className="section-subtitle">Dedicated professionals committed to your success</p>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {team.map((member, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                                className="card p-6 text-center">
                                <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white"
                                    style={{ background: i % 2 === 0 ? 'var(--gradient-primary)' : 'var(--gradient-secondary)' }}>
                                    {member.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <h3 className="text-lg font-semibold text-[var(--color-secondary-dark)]">{member.name}</h3>
                                <p className="text-sm font-medium text-[var(--color-primary)] mb-2">{member.role}</p>
                                <p className="text-sm text-gray-500">{member.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-gray-50">
                <div className="container mx-auto max-w-7xl text-center">
                    <div className="rounded-3xl p-10 md:p-14" style={{ background: 'var(--gradient-secondary)' }}>
                        <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)', color: 'white' }}>Want to Know More?</h2>
                        <p className="text-gray-300 mb-6 max-w-lg mx-auto">
                            Schedule a free consultation and let our experts guide you to the right path.
                        </p>
                        <Link to="/contact" className="btn btn-primary btn-lg">Contact Us</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;

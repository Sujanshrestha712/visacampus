import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineChevronDown, HiOutlineChevronUp, HiOutlineChatAlt2 } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const popIn = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

const faqs = [
    {
        category: 'General',
        items: [
            {
                q: 'What services does Visa Campus provide?',
                a: 'Visa Campus provides comprehensive services including university selection, admission guidance, test preparation (IELTS, TOEFL, GRE, GMAT), visa processing, scholarship assistance, SOP writing, and pre-departure orientation. We support students planning to study in over 25 countries.'
            },
            {
                q: 'Is the initial consultation free?',
                a: 'Yes! We offer a completely free initial consultation where our expert counselors assess your profile, discuss your goals, and recommend suitable countries and universities. There is no obligation to proceed after the consultation.'
            },
            {
                q: 'How long has Visa Campus been in operation?',
                a: 'Visa Campus has been operating since 2010 with over 16 years of experience. We have successfully placed more than 10,000 students in universities across 25+ countries.'
            },
        ]
    },
    {
        category: 'Universities & Admission',
        items: [
            {
                q: 'How do you select universities for students?',
                a: 'We consider multiple factors including your academic background, test scores, budget, career goals, preferred country, and personal preferences. Our counselors have in-depth knowledge of admission requirements for 500+ partner universities.'
            },
            {
                q: 'Can I apply to multiple universities?',
                a: 'Absolutely! We recommend applying to 5-8 universities including a mix of ambitious, target, and safety options. This strategy maximizes your chances of getting accepted by at least one of your preferred institutions.'
            },
            {
                q: 'What documents do I need for university applications?',
                a: 'Typically, you need academic transcripts, standardized test scores (IELTS/TOEFL, GRE/GMAT), Statement of Purpose, Letters of Recommendation, passport copy, CV/Resume, and financial documents. Requirements vary by university and country.'
            },
        ]
    },
    {
        category: 'Visa & Finance',
        items: [
            {
                q: 'What is your visa success rate?',
                a: 'Our visa success rate is 98%, which is one of the highest in the industry. Our experienced visa counselors thoroughly prepare your documentation and conduct mock interviews to maximize your chances.'
            },
            {
                q: 'Do you help with scholarship applications?',
                a: 'Yes! We actively help students identify and apply for suitable scholarships. Our team stays updated on scholarship deadlines and requirements across all partner universities and external funding bodies.'
            },
            {
                q: 'How much does it cost to study abroad?',
                a: 'Costs vary significantly by country and university. For example, annual tuition can range from $1,000 (Germany) to $50,000+ (US/UK). Living costs also vary. During your consultation, we provide detailed cost breakdowns for your preferred destinations.'
            },
        ]
    },
    {
        category: 'Process & Timeline',
        items: [
            {
                q: 'How long does the entire process take?',
                a: 'The typical timeline is 4-8 months from initial consultation to departure. This includes university selection (1-2 weeks), application submission (2-4 weeks), admission decision (4-8 weeks), visa processing (2-6 weeks), and pre-departure preparation.'
            },
            {
                q: 'When should I start the application process?',
                a: 'We recommend starting at least 8-12 months before your intended intake date. Early applications often have better scholarship opportunities and more course options. However, we can also assist with last-minute applications.'
            },
        ]
    }
];

const FAQ = () => {
    const [openItems, setOpenItems] = useState({});

    const toggleItem = (key) => {
        setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div>
            {/* Hero */}
            <section className="pt-32 pb-16 px-4" style={{ background: 'var(--gradient-secondary)' }}>
                <div className="container mx-auto max-w-7xl text-center">
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)', color: 'white' }}>
                        Frequently Asked Questions
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-gray-300 text-lg max-w-2xl mx-auto">
                        Find answers to the most common questions about studying abroad and our services
                    </motion.p>
                </div>
            </section>

            {/* FAQ Content */}
            <section className="section-padding">
                <div className="container mx-auto max-w-3xl">
                    {faqs.map((category, ci) => (
                        <motion.div key={ci}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-10"
                        >
                            <h2 className="text-xl font-bold mb-4 text-[var(--color-secondary-dark)] flex items-center gap-2"
                                style={{ fontFamily: 'var(--font-display)' }}>
                                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm text-white"
                                    style={{ background: 'var(--gradient-primary)' }}>{ci + 1}</span>
                                {category.category}
                            </h2>
                            <div className="space-y-3">
                                {category.items.map((item, i) => {
                                    const key = `${ci}-${i}`;
                                    const isOpen = openItems[key];
                                    return (
                                        <div key={i} className="card overflow-hidden">
                                            <button
                                                onClick={() => toggleItem(key)}
                                                className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                                            >
                                                <span className="font-medium text-[var(--color-secondary-dark)] pr-4">{item.q}</span>
                                                {isOpen ? (
                                                    <HiOutlineChevronUp className="shrink-0 text-[var(--color-primary)]" />
                                                ) : (
                                                    <HiOutlineChevronDown className="shrink-0 text-gray-400" />
                                                )}
                                            </button>
                                            <AnimatePresence>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                                                            {item.a}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}

                    {/* Still Have Questions */}
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        className="text-center rounded-2xl p-8 md:p-10 mt-8" style={{ background: 'rgba(249,115,22,0.05)', border: '2px dashed var(--color-primary)' }}>
                        <h3 className="text-xl font-bold mb-2 text-[var(--color-secondary-dark)]">Still Have Questions?</h3>
                        <p className="text-gray-500 text-sm mb-4">We're here to help! Contact us for a free consultation.</p>
                        <Link to="/contact" className="btn btn-primary">Contact Us</Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default FAQ;

import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineClock } from 'react-icons/hi';
import { contactAPI } from '../../services/api';
import toast from 'react-hot-toast';

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const popIn = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', country: '', message: '' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const validate = () => {
        const errs = {};
        if (!form.name.trim()) errs.name = 'Name is required';
        if (!form.email.trim()) errs.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email address';
        if (!form.message.trim()) errs.message = 'Message is required';
        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate();
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;

        setLoading(true);
        try {
            await contactAPI.submit(form);
            toast.success('Your inquiry has been submitted! We will contact you soon.');
            setForm({ name: '', email: '', phone: '', subject: '', country: '', message: '' });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to submit. Please try again.');
        }
        setLoading(false);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const contactInfo = [
        { icon: HiOutlineLocationMarker, title: 'Visit Us', lines: ['Putalisadak, Kathmandu', 'Nepal - 44600'] },
        { icon: HiOutlinePhone, title: 'Call Us', lines: ['+977-1-4567890', '+977-9801234567'] },
        { icon: HiOutlineMail, title: 'Email Us', lines: ['info@visacampus.com', 'admission@visacampus.com'] },
        { icon: HiOutlineClock, title: 'Office Hours', lines: ['Sun-Fri: 10:00 AM - 5:00 PM', 'Saturday: Closed'] },
    ];

    return (
        <div>
            {/* Hero */}
            <section className="pt-32 pb-16 px-4" style={{ background: 'var(--gradient-secondary)' }}>
                <div className="container mx-auto max-w-7xl text-center">
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)', color: 'white' }}>
                        Get In Touch
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-gray-300 text-lg max-w-2xl mx-auto">
                        Have questions about studying abroad? Fill out the form and our experts will get back to you within 24 hours.
                    </motion.p>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-8 -mt-1">
                <div className="container mx-auto max-w-7xl px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {contactInfo.map((info, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="card p-5 text-center">
                                <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ background: 'rgba(249,115,22,0.1)' }}>
                                    <info.icon className="text-[var(--color-primary)]" size={24} />
                                </div>
                                <h3 className="font-semibold text-sm mb-1 text-[var(--color-secondary-dark)]">{info.title}</h3>
                                {info.lines.map((l, j) => <p key={j} className="text-xs text-gray-500">{l}</p>)}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Form */}
            <section className="section-padding">
                <div className="container mx-auto max-w-4xl">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        className="card p-6 md:p-10">
                        <h2 className="text-2xl font-bold mb-2 text-[var(--color-secondary-dark)]" style={{ fontFamily: 'var(--font-display)' }}>
                            Send Us a Message
                        </h2>
                        <p className="text-gray-500 text-sm mb-6">Fill out the form below and we will get back to you as soon as possible.</p>
                        <form onSubmit={handleSubmit}>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="form-group">
                                    <label className="form-label">Full Name *</label>
                                    <input name="name" value={form.name} onChange={handleChange}
                                        className={`form-input ${errors.name ? 'error' : ''}`} placeholder="John Doe" />
                                    {errors.name && <p className="form-error">{errors.name}</p>}
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email Address *</label>
                                    <input name="email" type="email" value={form.email} onChange={handleChange}
                                        className={`form-input ${errors.email ? 'error' : ''}`} placeholder="john@example.com" />
                                    {errors.email && <p className="form-error">{errors.email}</p>}
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Phone Number</label>
                                    <input name="phone" value={form.phone} onChange={handleChange}
                                        className="form-input" placeholder="+977-9801234567" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Interested Country</label>
                                    <select name="country" value={form.country} onChange={handleChange} className="form-input">
                                        <option value="">Select Country</option>
                                        {['United Kingdom', 'United States', 'Canada', 'Australia', 'Germany', 'Singapore', 'Japan', 'New Zealand', 'Other'].map(c => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Subject</label>
                                <input name="subject" value={form.subject} onChange={handleChange}
                                    className="form-input" placeholder="e.g., Inquiry about studying in Canada" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Message *</label>
                                <textarea name="message" value={form.message} onChange={handleChange}
                                    className={`form-input ${errors.message ? 'error' : ''}`}
                                    placeholder="Tell us about your educational goals, preferred courses, and any specific questions..."
                                    rows={5} />
                                {errors.message && <p className="form-error">{errors.message}</p>}
                            </div>
                            <button type="submit" disabled={loading} className="btn btn-primary btn-lg w-full md:w-auto">
                                {loading ? 'Submitting...' : 'Submit Inquiry'}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Contact;

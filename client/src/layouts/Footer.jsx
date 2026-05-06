import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaTwitter } from 'react-icons/fa';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { newsletterAPI } from '../services/api';
import toast from 'react-hot-toast';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleNewsletter = async (e) => {
        e.preventDefault();
        if (!email) return;
        setLoading(true);
        try {
            await newsletterAPI.subscribe(email);
            toast.success('Subscribed successfully!');
            setEmail('');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to subscribe');
        }
        setLoading(false);
    };

    return (
        <footer className="bg-[var(--color-secondary-dark)] text-gray-300">
            {/* Newsletter Bar */}
            <div style={{ background: 'var(--gradient-primary)' }} className="py-16">
                <div className="container max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                    <div className="text-white md:w-1/2">
                        <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-display)', color: 'white' }}>Stay Updated</h3>
                        <p className="text-white/90 text-lg">Get the latest news on scholarships, universities, and visa updates directly to your inbox.</p>
                    </div>
                    <form onSubmit={handleNewsletter} className="flex w-full md:w-1/2 gap-3">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="px-5 py-4 rounded-xl flex-1 text-gray-800 outline-none shadow-inner"
                            required
                        />
                        <button type="submit" disabled={loading} className="btn bg-[var(--color-secondary-dark)] text-white hover:bg-[var(--color-secondary)] px-8 shadow-lg">
                            {loading ? '...' : 'Subscribe'}
                        </button>
                    </form>
                </div>
            </div>

            {/* Main Footer */}
            <div className="container py-20 text-gray-300">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
                    {/* Company Info */}
                    <div className="lg:col-span-4 pr-4">
                        <div className="flex items-center gap-3 mb-6 group">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white text-xl shadow-lg"
                                style={{ background: 'var(--gradient-primary)' }}>
                                VC
                            </div>
                            <span className="text-2xl font-bold text-white uppercase tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                                Visa<span style={{ color: 'var(--color-primary)' }}>Campus</span>
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed mb-4">
                            Your trusted partner for international education. We help students find the right university and guide them through every step of their journey abroad.
                        </p>
                        <div className="flex gap-4">
                            {[FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300"
                                >
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white font-semibold mb-6 text-lg" style={{ fontFamily: 'var(--font-display)' }}>Quick Links</h4>
                        <ul className="space-y-4">
                            {['About Us', 'Services', 'Universities', 'Contact', 'FAQ'].map((link, i) => (
                                <li key={i}>
                                    <Link
                                        to={`/${link.toLowerCase().replace(/\s+/g, '-').replace('-us', '')}`}
                                        className="text-[15px] hover:text-[var(--color-primary)] transition-colors inline-block"
                                    >
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Top Destinations */}
                    <div className="lg:col-span-3">
                        <h4 className="text-white font-semibold mb-6 text-lg" style={{ fontFamily: 'var(--font-display)' }}>Top Destinations</h4>
                        <ul className="space-y-4">
                            {['United Kingdom', 'United States', 'Canada', 'Australia', 'Germany', 'Singapore'].map((country, i) => (
                                <li key={i}>
                                    <Link
                                        to={`/universities?country=${encodeURIComponent(country)}`}
                                        className="text-[15px] hover:text-[var(--color-primary)] transition-colors inline-block"
                                    >
                                        Study in {country}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="lg:col-span-3">
                        <h4 className="text-white font-semibold mb-6 text-lg" style={{ fontFamily: 'var(--font-display)' }}>Contact Us</h4>
                        <ul className="space-y-5">
                            <li className="flex items-start gap-4 text-[15px]">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-[var(--color-primary)]">
                                    <HiLocationMarker size={20} />
                                </div>
                                <span className="pt-2">Kathmandu, Nepal<br />Putalisadak, Near City Center</span>
                            </li>
                            <li className="flex items-center gap-4 text-[15px]">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-[var(--color-primary)]">
                                    <HiPhone size={20} />
                                </div>
                                <span>+977-1-4567890</span>
                            </li>
                            <li className="flex items-center gap-4 text-[15px]">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-[var(--color-primary)]">
                                    <HiMail size={20} />
                                </div>
                                <span>info@visacampus.com</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10 bg-[var(--color-secondary-dark)]/50">
                <div className="container py-6 flex flex-col md:flex-row justify-between items-center text-[14px] text-gray-400 gap-4">
                    <p>© 2026 Visa Campus. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

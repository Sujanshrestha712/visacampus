import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Universities', path: '/universities' },
    { name: 'Smart AI', path: '/recommend-smart' },
    { name: 'FAQ', path: '/faq' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [location]);

    const navBg = scrolled || !isHome
        ? 'bg-white shadow-lg'
        : 'bg-transparent';

    const textColor = scrolled || !isHome
        ? 'text-gray-800'
        : 'text-white';

    const logoColor = scrolled || !isHome
        ? 'text-[var(--color-secondary)]'
        : 'text-white';

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
            style={{ height: '72px' }}
        >
            <div className="container mx-auto px-4 h-full flex items-center justify-between max-w-7xl">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white text-lg"
                        style={{ background: 'var(--gradient-primary)' }}>
                        VC
                    </div>
                    <div>
                        <span className={`text-xl font-bold ${logoColor} transition-colors`}>
                            Visa<span style={{ color: 'var(--color-primary)' }}>Campus</span>
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav Links */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`text-sm font-medium transition-colors hover:text-[var(--color-primary)] ${location.pathname === link.path
                                    ? 'text-[var(--color-primary)]'
                                    : textColor
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="hidden lg:block">
                    <Link to="/contact" className="btn btn-primary btn-sm">
                        Free Consultation
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className={`lg:hidden text-2xl ${textColor}`}
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <HiX /> : <HiMenu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white shadow-xl overflow-hidden"
                    >
                        <div className="px-4 py-6 space-y-3">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`block py-2 px-4 rounded-lg text-sm font-medium transition-colors ${location.pathname === link.path
                                            ? 'bg-orange-50 text-[var(--color-primary)]'
                                            : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link to="/contact" className="btn btn-primary w-full mt-4">
                                Free Consultation
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;

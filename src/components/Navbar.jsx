import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import logoBeyaz from '../assets/logo/kisa-beyaz-cizgili-logo.png';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const { language, toggleLanguage, t } = useLanguage();

    const menuItems = [
        { name: t('nav.home'), path: '/' },
        { name: t('nav.about'), path: '/about' },
        { name: t('nav.projects'), path: '/projects' },
        { name: t('nav.services'), path: '/services' },
        { name: t('nav.contact'), path: '/contact' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const isHome = location.pathname === '/';
    const showTransparent = isHome && !isScrolled;

    const getNavbarClass = () => {
        if (showTransparent) {
            return 'bg-gray-950/35 backdrop-blur-md border-b border-white/10 py-3.5';
        }
        return 'bg-gray-900/95 backdrop-blur-lg border-b border-white/10 shadow-md py-3';
    };

    const isActivePath = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname === path || location.pathname.startsWith(`${path}/`);
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${getNavbarClass()}`}
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <div className="flex justify-between items-center lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center gap-4">
                    {/* LEFT: Logo */}
                    <div className="flex items-center justify-self-start">
                        <Link to="/" className="flex items-center shrink-0">
                            <img
                                src={logoBeyaz}
                                alt="Korkmaz EPA İnşaat"
                                className="h-11 w-auto transition-opacity duration-200 hover:opacity-90"
                            />
                        </Link>
                    </div>

                    {/* CENTER: Navigation Links - Desktop Only */}
                    <div className="hidden lg:flex items-center justify-center gap-8">
                        {menuItems.map((item) => {
                            const active = isActivePath(item.path);
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`relative py-1 text-[15px] font-medium whitespace-nowrap transition-colors duration-200 ${active
                                        ? 'text-teal-400'
                                        : 'text-gray-300 hover:text-white'
                                        }`}
                                >
                                    {item.name}
                                    {active && (
                                        <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-teal-400 rounded-full" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* RIGHT: Language Toggle + CTA Button */}
                    <div className="flex items-center justify-self-end gap-3 shrink-0">
                        <button
                            onClick={toggleLanguage}
                            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold tracking-wider text-gray-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 rounded-lg transition-colors duration-200 cursor-pointer"
                            title={language === 'tr' ? 'Switch to English' : 'Türkçe\'ye geç'}
                            aria-label={language === 'tr' ? 'Switch to English' : 'Türkçe\'ye geç'}
                        >
                            <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 21a9 9 0 100-18 9 9 0 000 18zM3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 000 18M12 3a14.5 14.5 0 010 18" />
                            </svg>
                            <span>{language === 'tr' ? 'TR' : 'EN'}</span>
                        </button>

                        <Link
                            to="/contact"
                            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors duration-200 whitespace-nowrap"
                        >
                            {t('nav.getQuote')}
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Menü"
                        >
                            <div className="flex flex-col justify-center items-center w-6 h-5">
                                <span className={`block w-6 h-0.5 rounded-full bg-white transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                                <span className={`block w-6 h-0.5 rounded-full bg-white my-1.5 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 scale-0' : ''}`} />
                                <span className={`block w-6 h-0.5 rounded-full bg-white transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, y: -10, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="lg:hidden bg-gray-900 mt-2 mx-4 rounded-xl overflow-hidden shadow-2xl border border-white/10"
                    >
                        <div className="p-4">
                            <ul className="space-y-1">
                                {menuItems.map((item) => (
                                    <li key={item.path}>
                                        <Link
                                            to={item.path}
                                            className={`block py-3 px-4 rounded-lg font-medium text-base transition-colors ${isActivePath(item.path)
                                                ? 'bg-teal-900/40 text-teal-400'
                                                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                                                }`}
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-4 pt-4 border-t border-white/10">
                                <Link
                                    to="/contact"
                                    className="block py-3 px-4 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded-lg text-center transition-colors"
                                >
                                    {t('nav.getQuote')}
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;

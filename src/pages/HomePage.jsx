import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import logoUzunBeyaz from '../assets/logo/uzun-beyaz-cizgili-logo.png';
import anasayfaArkaplan from '../assets/Resimler-optimized/anasayfaresim.webp';
import { useLanguage } from '../context/LanguageContext';

const HomePage = () => {
    const { t } = useLanguage();

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url(${anasayfaArkaplan})`
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-gray-900/80" />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 flex flex-col items-center justify-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center w-full"
                >
                    <motion.img
                        src={logoUzunBeyaz}
                        alt="Korkmaz EPA İnşaat"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08, duration: 0.6 }}
                        className="h-44 sm:h-60 md:h-72 w-auto -mb-4 sm:-mb-6 select-none"
                    />

                    <motion.h1
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.16, duration: 0.6 }}
                        className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4 font-[family-name:var(--font-family-heading)]"
                    >
                        {t('home.slogan')}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.24, duration: 0.6 }}
                        className="text-base sm:text-xl text-gray-200 max-w-2xl mb-8 leading-relaxed"
                    >
                        {t('home.description')}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.32, duration: 0.6 }}
                    >
                        <Link
                            to="/contact"
                            className="group inline-flex items-center gap-3 px-8 py-4 text-base sm:text-lg font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-xl shadow-lg shadow-black/30 transition-all duration-200"
                        >
                            <span>{t('home.cta')}</span>
                            <svg
                                className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default HomePage;

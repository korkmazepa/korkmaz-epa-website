import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { features, stats } from '../data';
import kurumsalResim from '../assets/Resimler-optimized/Kurumsal-resim.webp';
import { useLanguage } from '../context/LanguageContext';

const AboutPage = () => {
    const { t } = useLanguage();
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <div className="min-h-screen bg-gray-900 transition-colors duration-300">
            {/* Hero Section */}
            <section className="pt-36 pb-14 lg:pt-40 lg:pb-16 bg-gradient-to-b from-gray-800/80 to-gray-900">
                <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white font-[family-name:var(--font-family-heading)] mb-5"
                    >
                        {t('about.pageTitle')}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
                    >
                        {t('about.pageDescription')}
                    </motion.p>
                </div>
            </section>

            {/* About Content */}
            <section className="py-12 lg:py-20">
                <div className="max-w-7xl mx-auto px-5 sm:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Image Side */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="relative"
                        >
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                                <img
                                    src={kurumsalResim}
                                    alt="Korkmaz EPA İnşaat şantiye"
                                    className="w-full h-[380px] sm:h-[460px] object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 via-transparent to-transparent" />
                            </div>
                        </motion.div>

                        {/* Content Side */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-5">
                                {t('about.paragraph1')}
                            </p>
                            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-10">
                                {t('about.paragraph2')}
                            </p>

                            {/* Features Grid */}
                            <div className="grid sm:grid-cols-2 gap-4">
                                {features.map((feature) => (
                                    <div
                                        key={feature.title}
                                        className="flex items-start gap-4 p-5 rounded-xl bg-gray-800/70 border border-white/10 hover:border-teal-500/40 transition-colors duration-200"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                                            {feature.icon}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-base text-white mb-0.5">
                                                {t(feature.titleKey)}
                                            </p>
                                            <p className="text-sm text-gray-400">
                                                {t(feature.descKey)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section ref={ref} className="py-16 lg:py-24 bg-gray-800/40 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-5 sm:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl sm:text-4xl font-bold text-white font-[family-name:var(--font-family-heading)]">
                            {t('about.statsTitle')} <span className="text-teal-400">Korkmaz EPA</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.45, delay: index * 0.08 }}
                                className="bg-gray-900/75 border border-white/10 hover:border-teal-500/30 rounded-xl p-6 sm:p-8 text-center transition-colors duration-200"
                            >
                                <div className="w-11 h-11 mx-auto mb-4 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center">
                                    {stat.icon}
                                </div>
                                <div className="text-3xl sm:text-4xl font-bold text-white tabular-nums mb-1.5 font-[family-name:var(--font-family-heading)]">
                                    {stat.number}{stat.suffix}
                                </div>
                                <p className="text-gray-400 text-sm sm:text-base">{t(stat.labelKey)}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;

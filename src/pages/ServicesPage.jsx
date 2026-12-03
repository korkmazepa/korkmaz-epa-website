import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { services } from '../data';
import { useLanguage } from '../context/LanguageContext';

const serviceKeys = [
    { title: 'services.residential', desc: 'services.residentialDesc', features: 'services.residentialFeatures' },
    { title: 'services.commercial', desc: 'services.commercialDesc', features: 'services.commercialFeatures' },
    { title: 'services.urbanRenewal', desc: 'services.urbanRenewalDesc', features: 'services.urbanRenewalFeatures' },
    { title: 'services.contracting', desc: 'services.contractingDesc', features: 'services.contractingFeatures' },
    { title: 'services.renovation', desc: 'services.renovationDesc', features: 'services.renovationFeatures' },
    { title: 'services.roofing', desc: 'services.roofingDesc', features: 'services.roofingFeatures' },
];

const ServicesPage = () => {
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
                        {t('services.pageTitle')}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
                    >
                        {t('services.pageDescription')}
                    </motion.p>
                </div>
            </section>

            {/* Services Grid */}
            <section ref={ref} className="py-12 lg:py-16 pb-24">
                <div className="max-w-7xl mx-auto px-5 sm:px-8">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                        {services.map((service, index) => {
                            const keys = serviceKeys[index];
                            const featureList = keys && Array.isArray(t(keys.features)) ? t(keys.features) : service.features;
                            const title = keys ? t(keys.title) : service.title;
                            const description = keys ? t(keys.desc) : service.description;

                            return (
                                <motion.div
                                    key={service.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.45, delay: index * 0.06 }}
                                    className="group relative bg-gray-800/75 border border-white/10 rounded-xl overflow-hidden hover:border-teal-500/40 flex flex-col card-hover"
                                >
                                    {/* Image */}
                                    <div className="relative h-52 overflow-hidden">
                                        <img
                                            src={service.image}
                                            alt={title}
                                            loading="lazy"
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
                                        <div className="absolute bottom-4 left-4 w-11 h-11 bg-gray-900/85 border border-teal-500/30 rounded-lg flex items-center justify-center text-teal-400 shadow-md">
                                            {service.icon}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6 flex flex-col flex-grow">
                                        <h3 className="text-xl font-bold text-white font-[family-name:var(--font-family-heading)] mb-3 group-hover:text-teal-400 transition-colors">
                                            {title}
                                        </h3>

                                        <p className="text-gray-400 text-sm sm:text-base mb-6 leading-relaxed flex-grow">
                                            {description}
                                        </p>

                                        <ul className="space-y-2.5 mt-auto pt-4 border-t border-white/5">
                                            {featureList.map((feature) => (
                                                <li key={feature} className="flex items-start text-sm text-gray-300">
                                                    <svg className="w-4 h-4 text-teal-400 mr-2.5 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServicesPage;

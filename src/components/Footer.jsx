import { Link } from 'react-router-dom';
import { socialLinks, contactInfo } from '../data';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
    const { t } = useLanguage();

    const quickLinks = [
        { name: t('nav.home'), path: '/' },
        { name: t('nav.about'), path: '/about' },
        { name: t('nav.projects'), path: '/projects' },
        { name: t('nav.services'), path: '/services' },
        { name: t('nav.contact'), path: '/contact' },
    ];

    const footerServices = [
        t('services.residential'),
        t('services.commercial'),
        t('services.urbanRenewal'),
        t('services.contracting'),
        t('services.renovation'),
        t('services.roofing'),
    ];

    return (
        <footer className="bg-gray-950 text-white relative border-t border-white/10">
            {/* CTA Section */}
            <div className="bg-gradient-to-r from-teal-900 via-teal-800 to-teal-900 border-b border-teal-500/20">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-center md:text-left">
                            <h3 className="text-2xl md:text-3xl font-bold text-white font-[family-name:var(--font-family-heading)]">
                                {t('footer.cta')}
                            </h3>
                            <p className="text-teal-100/90 mt-2 text-base">
                                {t('footer.ctaSubtitle')}
                            </p>
                        </div>
                        <a
                            href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                            className="inline-flex items-center gap-3 px-7 py-4 bg-white hover:bg-teal-50 text-teal-900 rounded-xl font-bold text-base sm:text-lg shadow-lg transition-colors duration-200 shrink-0"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            <span>{t('footer.callNow')}</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
                    {/* Company Info */}
                    <div>
                        <h4 className="text-lg font-bold font-[family-name:var(--font-family-heading)] text-white mb-4">
                            {contactInfo.company}
                        </h4>
                        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                            {t('footer.companyDesc')}
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 bg-white/5 hover:bg-teal-600 border border-white/10 rounded-lg flex items-center justify-center text-gray-300 hover:text-white transition-colors duration-200"
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-base font-bold font-[family-name:var(--font-family-heading)] text-white mb-5">
                            {t('footer.quickLinks')}
                        </h4>
                        <ul className="space-y-3 text-sm">
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-gray-400 hover:text-teal-400 transition-colors inline-flex items-center gap-2"
                                    >
                                        <svg className="w-3 h-3 text-teal-500/70" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                        </svg>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-base font-bold font-[family-name:var(--font-family-heading)] text-white mb-5">
                            {t('footer.ourServices')}
                        </h4>
                        <ul className="space-y-3 text-sm">
                            {footerServices.map((service) => (
                                <li key={service}>
                                    <Link
                                        to="/services"
                                        className="text-gray-400 hover:text-teal-400 transition-colors inline-flex items-center gap-2"
                                    >
                                        <svg className="w-3 h-3 text-teal-500/70" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                        </svg>
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-base font-bold font-[family-name:var(--font-family-heading)] text-white mb-5">
                            {t('footer.contact')}
                        </h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3 text-gray-400">
                                <svg className="w-5 h-5 text-teal-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>{contactInfo.address}</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <svg className="w-5 h-5 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="hover:text-teal-400 transition-colors">
                                    {contactInfo.phone}
                                </a>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <svg className="w-5 h-5 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <a href={`mailto:${contactInfo.email}`} className="hover:text-teal-400 transition-colors">
                                    {contactInfo.email}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-gray-500 text-sm text-center md:text-left">
                            {t('footer.allRights')}
                        </p>
                        <p className="text-gray-500 text-sm">
                            {contactInfo.companyFull}
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

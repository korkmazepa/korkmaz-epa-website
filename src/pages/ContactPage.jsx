import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { contactInfo } from '../data';
import { useLanguage } from '../context/LanguageContext';

// Web3Forms Configuration
const WEB3FORMS_ACCESS_KEY = '7203c09f-8103-45cc-94a6-d8e3196d6e00';


// Popular country codes with flag images from CDN
const countryCodes = [
    { code: '+90', country: 'TR', flagUrl: 'https://flagcdn.com/24x18/tr.png' },
    { code: '+1', country: 'US', flagUrl: 'https://flagcdn.com/24x18/us.png' },
    { code: '+44', country: 'GB', flagUrl: 'https://flagcdn.com/24x18/gb.png' },
    { code: '+49', country: 'DE', flagUrl: 'https://flagcdn.com/24x18/de.png' },
    { code: '+33', country: 'FR', flagUrl: 'https://flagcdn.com/24x18/fr.png' },
    { code: '+31', country: 'NL', flagUrl: 'https://flagcdn.com/24x18/nl.png' },
    { code: '+39', country: 'IT', flagUrl: 'https://flagcdn.com/24x18/it.png' },
    { code: '+34', country: 'ES', flagUrl: 'https://flagcdn.com/24x18/es.png' },
    { code: '+7', country: 'RU', flagUrl: 'https://flagcdn.com/24x18/ru.png' },
    { code: '+994', country: 'AZ', flagUrl: 'https://flagcdn.com/24x18/az.png' },
];

// Format phone number as XXX XXX XX XX
const formatPhoneNumber = (value) => {
    // Remove all non-digit characters
    const digits = value.replace(/\D/g, '');

    // Format as XXX XXX XX XX
    let formatted = '';
    if (digits.length > 0) formatted += digits.slice(0, 3);
    if (digits.length > 3) formatted += ' ' + digits.slice(3, 6);
    if (digits.length > 6) formatted += ' ' + digits.slice(6, 8);
    if (digits.length > 8) formatted += ' ' + digits.slice(8, 10);

    return formatted;
};

const ContactPage = () => {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        ad_soyad: '',
        telefon: '',
        email: '',
        konu: '',
        mesaj: ''
    });
    const [countryCode, setCountryCode] = useState('+90');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

    // Get selected country object
    const selectedCountry = countryCodes.find(c => c.code === countryCode) || countryCodes[0];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            // Prepare form data for Web3Forms
            const formDataToSend = {
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: `Korkmaz EPA İletişim: ${formData.konu}`,
                from_name: formData.ad_soyad,
                name: formData.ad_soyad,
                email: formData.email,
                phone: `${countryCode} ${formData.telefon}`,
                message: formData.mesaj,
                konu: formData.konu
            };

            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formDataToSend)
            });

            const result = await response.json();

            if (result.success) {
                setSubmitStatus('success');
                setFormData({
                    ad_soyad: '',
                    telefon: '',
                    email: '',
                    konu: '',
                    mesaj: ''
                });
                setCountryCode('+90');
            } else {
                throw new Error(result.message || 'Form submission failed');
            }
        } catch (error) {
            console.error('Web3Forms Error:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a1929] transition-colors duration-300">
            {/* Hero Section */}
            <section className="pt-36 pb-14 lg:pt-40 lg:pb-16 bg-gradient-to-b from-[#0f172a] to-[#0a1929]">
                <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white font-[family-name:var(--font-family-heading)] mb-5"
                    >
                        {t('contact.pageTitle')}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
                    >
                        {t('contact.pageDescription')}
                    </motion.p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="py-12 lg:py-16 pb-24">
                <div className="max-w-7xl mx-auto px-5 sm:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-2xl font-bold text-white font-[family-name:var(--font-family-heading)] mb-8">
                                {t('contact.infoTitle')}
                            </h2>

                            <div className="space-y-6">
                                {/* Phone */}
                                <div className="flex items-start gap-4 p-6 bg-[#1e293b] rounded-2xl border border-white/5 shadow-sm hover:shadow-lg transition-all card-hover group">
                                    <div className="w-12 h-12 bg-[#0a1929] rounded-xl flex items-center justify-center text-[#14b8a6] group-hover:scale-110 transition-transform">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white mb-1">{t('contact.phone')}</h3>
                                        <a
                                            href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                                            className="text-xl font-bold text-[#14b8a6] hover:text-[#2dd4bf] transition-colors"
                                        >
                                            {contactInfo.phone}
                                        </a>
                                    </div>
                                </div>

                                {/* Address */}
                                <div className="flex items-start gap-4 p-6 bg-[#1e293b] rounded-2xl border border-white/5 shadow-sm hover:shadow-lg transition-all card-hover group">
                                    <div className="w-12 h-12 bg-[#0a1929] rounded-xl flex items-center justify-center text-[#14b8a6] group-hover:scale-110 transition-transform">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white mb-1">{t('contact.address')}</h3>
                                        <p className="text-gray-400">
                                            {t('contact.fullAddress')}
                                        </p>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="flex items-start gap-4 p-6 bg-[#1e293b] rounded-2xl border border-white/5 shadow-sm hover:shadow-lg transition-all card-hover group">
                                    <div className="w-12 h-12 bg-[#0a1929] rounded-xl flex items-center justify-center text-[#14b8a6] group-hover:scale-110 transition-transform">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white mb-1">{t('contact.email')}</h3>
                                        <a
                                            href={`mailto:${contactInfo.email}`}
                                            className="text-[#14b8a6] hover:text-[#2dd4bf] transition-colors"
                                        >
                                            {contactInfo.email}
                                        </a>
                                    </div>
                                </div>

                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <h2 className="text-2xl font-bold text-white font-[family-name:var(--font-family-heading)] mb-8">
                                {t('contact.formTitle')}
                            </h2>

                            {/* Success Message */}
                            {submitStatus === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mb-6 p-4 bg-teal-950/70 border border-teal-500/40 rounded-xl text-teal-300 text-sm"
                                >
                                    {t('contact.successMessage')}
                                </motion.div>
                            )}

                            {/* Error Message */}
                            {submitStatus === 'error' && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mb-6 p-4 bg-red-900/50 border border-red-500 rounded-xl text-red-300"
                                >
                                    {t('contact.errorMessage')}
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-200 mb-2">
                                            {t('contact.fullName')}
                                        </label>
                                        <input
                                            type="text"
                                            name="ad_soyad"
                                            value={formData.ad_soyad}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3.5 rounded-xl border border-gray-700 bg-[#0a1929]/50 text-white text-base focus:ring-2 focus:ring-[#14b8a6] focus:border-[#14b8a6] transition-all placeholder:text-gray-500"
                                            placeholder={t('contact.fullNamePlaceholder')}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-200 mb-2">
                                            {t('contact.phone')}
                                        </label>
                                        <div className="flex gap-2">
                                            {/* Custom Country Code Dropdown */}
                                            <div className="relative shrink-0">
                                                <button
                                                    type="button"
                                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                                    className="w-26 px-3 py-3.5 rounded-xl border border-gray-700 bg-[#0a1929]/50 text-white text-base focus:ring-2 focus:ring-[#14b8a6] focus:border-[#14b8a6] transition-all cursor-pointer flex items-center justify-between gap-1.5"
                                                >
                                                    <span className="flex items-center gap-1.5">
                                                        <img src={selectedCountry.flagUrl} alt="" className="w-5 h-auto rounded-sm" />
                                                        <span className="text-sm font-medium">{selectedCountry.code}</span>
                                                    </span>
                                                    <svg
                                                        className={`w-3.5 h-3.5 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </button>

                                                {isDropdownOpen && (
                                                    <div className="absolute top-full left-0 mt-2 w-40 bg-[#1e293b] border border-gray-600 rounded-xl shadow-xl z-50 overflow-hidden">
                                                        {countryCodes.map((country) => (
                                                            <button
                                                                key={country.code}
                                                                type="button"
                                                                onClick={() => {
                                                                    setCountryCode(country.code);
                                                                    setIsDropdownOpen(false);
                                                                }}
                                                                className={`w-full px-3.5 py-2.5 flex items-center gap-2.5 hover:bg-gray-700 transition-colors text-left ${countryCode === country.code ? 'bg-[#0a1929] text-teal-400' : 'text-white'
                                                                    }`}
                                                            >
                                                                <img src={country.flagUrl} alt="" className="w-5 h-auto rounded-sm" />
                                                                <span className="text-sm">{country.code}</span>
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>

                                            <input
                                                type="tel"
                                                name="telefon"
                                                value={formData.telefon}
                                                onChange={(e) => {
                                                    const formatted = formatPhoneNumber(e.target.value);
                                                    setFormData(prev => ({ ...prev, telefon: formatted }));
                                                }}
                                                required
                                                maxLength={13}
                                                className="min-w-0 flex-1 px-4 py-3.5 rounded-xl border border-gray-700 bg-[#0a1929]/50 text-white text-base focus:ring-2 focus:ring-[#14b8a6] focus:border-[#14b8a6] transition-all placeholder:text-gray-500"
                                                placeholder={t('contact.phonePlaceholder')}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-base font-semibold text-gray-200 mb-3">
                                        {t('contact.email')}
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-5 py-4 rounded-2xl border border-gray-700 bg-[#0a1929]/50 text-white text-lg focus:ring-2 focus:ring-[#14b8a6] focus:border-[#14b8a6] transition-all placeholder:text-gray-500"
                                        placeholder={t('contact.emailPlaceholder')}
                                    />
                                </div>

                                <div>
                                    <label className="block text-base font-semibold text-gray-200 mb-3">
                                        {t('contact.subject')}
                                    </label>
                                    <select
                                        name="konu"
                                        value={formData.konu}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-5 py-4 rounded-2xl border border-gray-700 bg-[#0a1929]/50 text-white text-lg focus:ring-2 focus:ring-[#14b8a6] focus:border-[#14b8a6] transition-all appearance-none cursor-pointer"
                                        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239ca3af'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.25rem' }}
                                    >
                                        <option value="">{t('contact.subjectPlaceholder')}</option>
                                        <option value="Konut Projesi">{t('contact.subjects.residential')}</option>
                                        <option value="Ticari Proje">{t('contact.subjects.commercial')}</option>
                                        <option value="Kentsel Dönüşüm">{t('contact.subjects.urbanRenewal')}</option>
                                        <option value="Taahhüt İşleri">{t('contact.subjects.contracting')}</option>
                                        <option value="Diğer">{t('contact.subjects.other')}</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-base font-semibold text-gray-200 mb-3">
                                        {t('contact.message')}
                                    </label>
                                    <textarea
                                        name="mesaj"
                                        value={formData.mesaj}
                                        onChange={handleChange}
                                        required
                                        rows={6}
                                        className="w-full px-5 py-4 rounded-2xl border border-gray-700 bg-[#0a1929]/50 text-white text-lg focus:ring-2 focus:ring-[#14b8a6] focus:border-[#14b8a6] transition-all resize-none placeholder:text-gray-500"
                                        placeholder={t('contact.messagePlaceholder')}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`w-full py-4 px-8 rounded-xl font-semibold text-base text-white transition-colors duration-200 ${isSubmitting
                                        ? 'bg-gray-600 cursor-not-allowed'
                                        : 'bg-teal-600 hover:bg-teal-500 cursor-pointer shadow-lg shadow-black/25'
                                        }`}
                                >
                                    {isSubmitting ? t('contact.sendingButton') : t('contact.submitButton')}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;

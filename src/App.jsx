import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import './index.css'
import ThemeProvider from './context/ThemeProvider'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectsPage'
import AllProjectsPage from './pages/AllProjectsPage'
import ServicesPage from './pages/ServicesPage'
import ContactPage from './pages/ContactPage'
import { ROUTE_SEO, getCanonicalUrl } from './seoConfig'

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Birden fazla yöntem kullan - mobil uyumluluk için
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0; // Safari için
  }, [pathname]);

  return null;
};

// Keep canonical, title, description, og tags, and html lang synced per route
const SeoManager = () => {
  const { pathname } = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const routeMeta = ROUTE_SEO[normalizedPath];
    const langKey = language === 'en' ? 'en' : 'tr';
    const canonicalUrl = getCanonicalUrl(normalizedPath);

    document.documentElement.lang = langKey;

    if (routeMeta) {
      const { title, description } = routeMeta[langKey];
      document.title = title;

      const setMeta = (attrName, attrValue, content) => {
        let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
        if (!el) {
          el = document.createElement('meta');
          el.setAttribute(attrName, attrValue);
          document.head.appendChild(el);
        }
        el.setAttribute('content', content);
      };

      setMeta('name', 'description', description);
      setMeta('property', 'og:title', title);
      setMeta('property', 'og:description', description);
      if (canonicalUrl) {
        setMeta('property', 'og:url', canonicalUrl);
      }

      let canonicalEl = document.querySelector('link[rel="canonical"]');
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalEl);
      }
      if (canonicalUrl) {
        canonicalEl.setAttribute('href', canonicalUrl);
      }

      const robotsEl = document.querySelector('meta[name="robots"]');
      if (robotsEl) {
        robotsEl.remove();
      }
    } else {
      document.title =
        langKey === 'en'
          ? 'Page Not Found | Korkmaz EPA Construction'
          : 'Sayfa Bulunamadı | Korkmaz EPA İnşaat';

      const canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl) {
        canonicalEl.remove();
      }

      let robotsEl = document.querySelector('meta[name="robots"]');
      if (!robotsEl) {
        robotsEl = document.createElement('meta');
        robotsEl.setAttribute('name', 'robots');
        document.head.appendChild(robotsEl);
      }
      robotsEl.setAttribute('content', 'noindex, follow');
    }
  }, [pathname, language]);

  return null;
};

const NotFoundPage = () => {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-teal-600 dark:text-teal-400 font-semibold text-lg mb-2">404</p>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
        {isEn ? 'Page Not Found' : 'Sayfa Bulunamadı'}
      </h1>
      <p className="text-gray-600 dark:text-gray-300 max-w-md mb-8">
        {isEn
          ? 'The page you are looking for does not exist or has been moved.'
          : 'Aradığınız sayfa bulunamadı veya taşınmış olabilir.'}
      </p>
      <Link
        to="/"
        className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold transition-colors"
      >
        {isEn ? 'Back to Home' : 'Ana Sayfaya Dön'}
      </Link>
    </section>
  );
};

// Page transition wrapper
const PageWrapper = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
};

// Animated routes component
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
        <Route path="/kurumsal" element={<Navigate to="/about" replace />} />
        <Route path="/projects" element={<PageWrapper><ProjectsPage /></PageWrapper>} />
        <Route path="/projects/all" element={<PageWrapper><AllProjectsPage /></PageWrapper>} />
        <Route path="/referanslar" element={<Navigate to="/projects" replace />} />
        <Route path="/referanslar/all" element={<Navigate to="/projects/all" replace />} />
        <Route path="/services" element={<PageWrapper><ServicesPage /></PageWrapper>} />
        <Route path="/hizmetler" element={<Navigate to="/services" replace />} />
        <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
        <Route path="/iletisim" element={<Navigate to="/contact" replace />} />
        <Route path="*" element={<PageWrapper><NotFoundPage /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <ScrollToTop />
          <SeoManager />
          <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
            <Navbar />
            <main>
              <AnimatedRoutes />
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App

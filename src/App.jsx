import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import MainLayout from './layouts/MainLayout.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const VisaRegistration = lazy(() => import('./pages/VisaRegistration.jsx'));
const FAQ = lazy(() => import('./pages/FAQ.jsx'));
const AboutUzbekistan = lazy(() => import('./pages/AboutUzbekistan.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));

function ScrollAndMeta() {
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  useEffect(() => {
    const key = pathname === '/' ? 'home' : pathname.replace('/', '');
    const title = t(`seo.${key}.title`, { defaultValue: t('seo.home.title') });
    const description = t(`seo.${key}.description`, { defaultValue: t('seo.home.description') });
    document.documentElement.lang = i18n.language;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
  }, [pathname, t, i18n.language]);

  return null;
}

function PageShell({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <MainLayout>
      <ScrollAndMeta />
      <Suspense fallback={<LoadingScreen />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageShell><Home /></PageShell>} />
            <Route path="/visa-registration" element={<PageShell><VisaRegistration /></PageShell>} />
            <Route path="/faq" element={<PageShell><FAQ /></PageShell>} />
            <Route path="/about" element={<PageShell><AboutUzbekistan /></PageShell>} />
            <Route path="/contact" element={<PageShell><Contact /></PageShell>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </MainLayout>
  );
}

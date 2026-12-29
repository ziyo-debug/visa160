import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FileCheck2, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { navigation } from '../data/navigation.js';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  const linkClass = ({ isActive }) =>
    `block rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-blue-50 text-primary dark:bg-blue-500/15 dark:text-blue-200'
        : 'text-slate-700 hover:bg-slate-100 hover:text-primary dark:text-slate-200 dark:hover:bg-slate-800/80 dark:hover:text-white'
    }`;

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-950/90 dark:shadow-slate-950/40"
    >
      <nav className="container-page flex h-20 items-center justify-between gap-4" aria-label={t('nav.primary')}>
        <NavLink to="/" className="flex items-center gap-3 rounded-2xl focus-visible:outline-accent" onClick={() => setOpen(false)}>
          <motion.span
            whileHover={{ rotate: -4, scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-sm dark:bg-blue-600"
          >
            <FileCheck2 aria-hidden="true" />
          </motion.span>
          <span className="min-w-0">
            <span className="block truncate text-base font-bold text-ink dark:text-white">{t('brand.name')}</span>
            <span className="block truncate text-xs text-muted dark:text-slate-400">{t('brand.tagline')}</span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <NavLink key={item.href} to={item.href} className={linkClass}>
              {({ isActive }) => (
                <span className="relative whitespace-nowrap">
                  {t(item.labelKey)}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary dark:bg-blue-300"
                    />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-primary transition hover:bg-blue-50 dark:text-blue-200 dark:hover:bg-slate-800 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="overflow-hidden border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 lg:hidden"
          >
            <div className="container-page flex flex-col gap-1.5 py-4">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <NavLink to={item.href} className={linkClass} onClick={() => setOpen(false)}>
                    {t(item.labelKey)}
                  </NavLink>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

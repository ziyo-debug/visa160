import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { languages } from '../data/navigation.js';

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const activeLanguage = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0];

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    localStorage.setItem('language', code);
  };

  return (
    <div className="flex rounded-full bg-slate-100 p-1 shadow-inner dark:bg-slate-800/90" aria-label={t('nav.languageSwitcher')}>
      {languages.map((language) => {
        const isActive = activeLanguage === language.code;
        return (
          <motion.button
            key={language.code}
            type="button"
            onClick={() => changeLanguage(language.code)}
            whileTap={{ scale: 0.92 }}
            whileHover={{ y: -1 }}
            className={`rounded-full px-2.5 py-1.5 text-xs font-bold transition sm:px-3 ${
              isActive
                ? 'bg-primary text-white shadow-sm dark:bg-blue-600'
                : 'text-muted hover:text-primary dark:text-slate-300 dark:hover:text-white'
            }`}
            aria-pressed={isActive}
            aria-label={`${t('nav.changeLanguage')} ${language.name}`}
          >
            {language.label}
          </motion.button>
        );
      })}
    </div>
  );
}

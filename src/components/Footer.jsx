import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { navigation } from '../data/navigation.js';
import TelegramIcon from './TelegramIcon.jsx';

export default function Footer() {
  const { t } = useTranslation();
  const phone = t('contact.info.phone');
  const email = t('contact.info.email');
  const telegramUrl = t('contact.info.telegram');
  const telegramHandle = t('contact.info.telegramHandle');

  return (
    <footer className="border-t border-white/10 bg-primaryDark text-white transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <h2 className="text-xl font-bold tracking-tight">{t('brand.name')}</h2>
          <p className="mt-4 max-w-xl leading-7 text-blue-100/90 dark:text-slate-300">{t('footer.description')}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#229ED9] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1c8cc2] active:scale-[0.98]"
            >
              <TelegramIcon size={17} />
              <span>{t('contact.telegram.cta')}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-blue-200 dark:text-slate-400">{t('footer.navigation')}</h3>
          <ul className="mt-4 space-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="text-blue-100/90 transition hover:text-white dark:text-slate-300 dark:hover:text-white">
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-blue-200 dark:text-slate-400">{t('footer.contact')}</h3>
          <ul className="mt-4 space-y-3 text-blue-100/90 dark:text-slate-300">
            <li>
              <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="inline-flex items-center gap-2.5 transition hover:text-white">
                <Phone size={17} className="flex-none" aria-hidden="true" />
                <span>{phone}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${email}`} className="inline-flex items-center gap-2.5 break-all transition hover:text-white">
                <Mail size={17} className="flex-none" aria-hidden="true" />
                <span>{email}</span>
              </a>
            </li>
            <li>
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 break-all transition hover:text-white"
              >
                <TelegramIcon size={17} className="flex-none text-[#53bef0]" />
                <span>{telegramHandle}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 dark:border-slate-800">
        <div className="container-page flex flex-col gap-3 py-5 text-sm text-blue-100/80 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
          <div className="flex gap-5">
            <a href="#" className="transition hover:text-white">{t('footer.privacy')}</a>
            <a href="#" className="transition hover:text-white">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

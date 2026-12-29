import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Button from './Button.jsx';

export default function Hero() {
  const { t } = useTranslation();
  const stats = t('home.hero.stats', { returnObjects: true });
  const checklist = t('home.hero.checklist', { returnObjects: true });

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-emerald-50 text-ink transition-colors duration-300 dark:from-slate-950 dark:via-slate-900 dark:to-[#061826] dark:text-white">
      <motion.img
        src="/golden-gate-bridge.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 hidden w-[46rem] max-w-none opacity-[0.14] mix-blend-multiply dark:opacity-[0.22] dark:mix-blend-screen sm:block"
        initial={{ x: -60 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      />
      <motion.img
        src="/statue-of-liberty.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-4 hidden h-[31rem] opacity-[0.12] mix-blend-multiply dark:opacity-[0.2] dark:mix-blend-screen md:block"
        initial={{ y: 35 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -right-24 top-12 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-500/20"
        animate={{ y: [0, 18, 0], x: [0, -12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -left-24 bottom-10 h-64 w-64 rounded-full bg-blue-200/50 blur-3xl dark:bg-blue-500/20"
        animate={{ y: [0, -16, 0], x: [0, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="container-page relative grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm ring-1 ring-blue-100 dark:bg-slate-900 dark:text-blue-200 dark:ring-slate-700"
          >
            <ShieldCheck size={18} aria-hidden="true" />
            {t('home.hero.eyebrow')}
          </motion.p>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-ink dark:text-white sm:text-5xl lg:text-6xl">
            {t('home.hero.title')}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted dark:text-slate-200">{t('home.hero.description')}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/visa-registration">
              {t('home.hero.primaryCta')} <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button to="/faq" variant="secondary">{t('home.hero.secondaryCta')}</Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{ opacity: { duration: 0.55, delay: 0.1 }, scale: { duration: 0.55, delay: 0.1 }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
          className="relative rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-slate-200 dark:bg-slate-900/95 dark:ring-slate-700"
        >
          <div className="rounded-[1.5rem] bg-primary p-6 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">{t('home.hero.cardLabel')}</p>
            <h2 className="mt-4 text-2xl font-bold">{t('home.hero.cardTitle')}</h2>
            <ul className="mt-6 space-y-4">
              {checklist.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.25 + index * 0.08 }}
                  className="flex gap-3"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-emerald-300" aria-hidden="true" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.45 + index * 0.08 }}
                whileHover={{ y: -3 }}
                className="rounded-2xl bg-surface p-4 dark:bg-slate-800"
              >
                <p className="text-2xl font-bold text-primary dark:text-blue-300">{stat.value}</p>
                <p className="mt-1 text-sm text-muted dark:text-slate-300">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

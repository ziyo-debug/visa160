import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ContactForm from '../components/ContactForm.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import Card from '../components/Card.jsx';
import TelegramIcon from '../components/TelegramIcon.jsx';

export default function Contact() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const email = t('contact.info.email');
  const telegramUrl = t('contact.info.telegram');
  const telegramHandle = t('contact.info.telegramHandle');
  const cards = t('contact.cards', { returnObjects: true });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be blocked in non-HTTPS contexts
    }
  };

  return (
    <>
      <section className="section-padding bg-surface">
        <div className="container-page">
          <SectionTitle
            eyebrow={t('contact.eyebrow')}
            title={t('contact.title')}
            description={t('contact.description', { email })}
          />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page grid items-start gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          <ContactForm recipientEmail={email} />

          <div className="grid gap-4">
            {cards.map((item) => {
              const isEmail = item.type === 'email' || item.value === email;
              const Icon = isEmail ? Mail : Phone;
              const href = isEmail
                ? `mailto:${item.value}`
                : `tel:${item.value.replace(/[^\d+]/g, '')}`;

              return (
                <Card key={item.label} hover={false} className="p-6">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-blue-50 text-primary dark:bg-blue-500/15 dark:text-blue-300">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-muted dark:text-slate-400">
                        {item.label}
                      </h3>
                      <a
                        href={href}
                        className="mt-1.5 block break-all text-base font-semibold text-ink transition hover:text-primary dark:text-white dark:hover:text-blue-300"
                      >
                        {item.value}
                      </a>
                      {isEmail && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-primary dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white"
                        >
                          {copied ? <Check size={14} className="text-accent" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                          {copied ? t('contact.actions.copied') : t('contact.actions.copyEmail')}
                        </button>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}

            <Card
              hover={false}
              className="border-sky-200/90 bg-gradient-to-br from-sky-50 via-white to-blue-50 p-6 dark:border-sky-900/70 dark:from-sky-950/50 dark:via-slate-900 dark:to-slate-900"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-[#229ED9] text-white shadow-sm shadow-sky-500/30">
                  <TelegramIcon size={24} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-sky-700 dark:text-sky-300">
                    {t('contact.telegram.label')}
                  </h3>
                  <p className="mt-1.5 break-all text-base font-semibold text-ink dark:text-white">
                    {telegramHandle}
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-muted dark:text-slate-300">
                    {t('contact.telegram.description')}
                  </p>
                  <a
                    href={telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#229ED9] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1c8cc2] active:scale-[0.98]"
                  >
                    <TelegramIcon size={15} />
                    <span>{t('contact.telegram.cta')}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Card>

            <Card hover={false} className="border-emerald-200/80 bg-emerald-50/70 p-6 dark:border-emerald-900/70 dark:bg-emerald-950/30">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-emerald-100 text-accent dark:bg-emerald-900/60 dark:text-emerald-300">
                  <ShieldCheck size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-emerald-950 dark:text-emerald-100">
                    {t('contact.note.title')}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-emerald-900/90 dark:text-emerald-100/80">
                    {t('contact.note.description')}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}

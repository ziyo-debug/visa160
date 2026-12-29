import { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from './Button.jsx';

const initialValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const inputClasses =
  'w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 font-normal text-ink transition placeholder:text-slate-400 hover:border-slate-400 focus:border-primary focus:outline-none focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:hover:border-slate-600 dark:focus:border-blue-400 dark:focus:ring-blue-950/80';

export default function ContactForm({ recipientEmail = 'sarvarabdullayev1997@gmail.com' }) {
  const { t } = useTranslation();
  const [values, setValues] = useState(initialValues);
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'activation' | 'error'

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (status === 'error' || status === 'activation') setStatus('idle');
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject || 'Visa Registration Inquiry');
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
    );
    return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (honey) return;
    setStatus('submitting');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          _replyto: values.email.trim(),
          _subject: values.subject.trim() || 'New message from Amerika Sehrli Diyor',
          subject: values.subject.trim(),
          message: values.message.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: honey,
        }),
      });

      const data = await response.json().catch(() => null);
      const message = String(data?.message || '').toLowerCase();

      if (message.includes('activation') || message.includes('activate')) {
        setStatus('activation');
        return;
      }

      if (!response.ok || (data && data.success !== 'true' && data.success !== true)) {
        throw new Error(data?.message || 'Failed to send message');
      }

      setStatus('success');
      setValues(initialValues);
    } catch {
      setStatus('error');
    }
  };

  const isSubmitting = status === 'submitting';

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900 sm:p-8"
    >
      <input
        type="text"
        name="_honey"
        value={honey}
        onChange={(event) => setHoney(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-ink dark:text-slate-100">
            {t('contact.form.name')}
            <input
              required
              type="text"
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
              disabled={isSubmitting}
              className={inputClasses}
              placeholder={t('contact.form.namePlaceholder')}
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-ink dark:text-slate-100">
            {t('contact.form.email')}
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              disabled={isSubmitting}
              className={inputClasses}
              placeholder={t('contact.form.emailPlaceholder')}
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm font-semibold text-ink dark:text-slate-100">
          {t('contact.form.subject')}
          <input
            required
            type="text"
            name="subject"
            value={values.subject}
            onChange={handleChange}
            disabled={isSubmitting}
            className={inputClasses}
            placeholder={t('contact.form.subjectPlaceholder')}
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-ink dark:text-slate-100">
          {t('contact.form.message')}
          <textarea
            required
            name="message"
            rows="6"
            value={values.message}
            onChange={handleChange}
            disabled={isSubmitting}
            className={`${inputClasses} resize-y`}
            placeholder={t('contact.form.messagePlaceholder')}
          />
        </label>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
            {isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                {t('contact.form.sending')}
              </>
            ) : (
              <>
                {t('contact.form.submit')}
                <Send size={18} aria-hidden="true" />
              </>
            )}
          </Button>
          <a
            href={`mailto:${recipientEmail}`}
            className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-muted transition hover:text-primary dark:text-slate-400 dark:hover:text-blue-300"
          >
            <Mail size={16} aria-hidden="true" />
            {t('contact.form.orEmailDirect')}
          </a>
        </div>

        {status === 'success' && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-100"
          >
            <CheckCircle2 size={18} className="mt-0.5 flex-none text-accent" aria-hidden="true" />
            <p>{t('contact.form.success', { email: recipientEmail })}</p>
          </div>
        )}

        {status === 'activation' && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-800/80 dark:bg-amber-950/50 dark:text-amber-100"
          >
            <AlertCircle size={18} className="mt-0.5 flex-none text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <p>{t('contact.form.activation', { email: recipientEmail })}</p>
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="grid gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-950 dark:border-red-900/70 dark:bg-red-950/50 dark:text-red-100"
          >
            <div className="flex items-start gap-3">
              <AlertCircle size={18} className="mt-0.5 flex-none text-red-600 dark:text-red-400" aria-hidden="true" />
              <p>{t('contact.form.error', { email: recipientEmail })}</p>
            </div>
            <div>
              <Button href={buildMailtoHref()} variant="secondary" className="px-4 py-2 text-xs">
                <Mail size={15} aria-hidden="true" />
                {t('contact.form.openEmailApp')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

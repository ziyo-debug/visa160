import { AlertCircle, CheckSquare, ClipboardList, FileWarning, Landmark, Timer } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import AlertBanner from '../components/AlertBanner.jsx';
import FeatureCard from '../components/FeatureCard.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import Timeline from '../components/Timeline.jsx';

const sectionIcons = [Timer, ClipboardList, CheckSquare, FileWarning, Landmark];

export default function VisaRegistration() {
  const { t } = useTranslation();
  const sections = t('visa.sections', { returnObjects: true });

  return (
    <>
      <section className="bg-surface py-16">
        <div className="container-page">
          <SectionTitle eyebrow={t('visa.eyebrow')} title={t('visa.title')} description={t('visa.description')} />
          <div className="mt-8">
            <AlertBanner title={t('common.verifyTitle')}>{t('common.verifyText')}</AlertBanner>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((item, index) => (
            <FeatureCard key={item.title} icon={sectionIcons[index] || AlertCircle} title={item.title} description={item.description} />
          ))}
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionTitle eyebrow={t('visa.process.eyebrow')} title={t('visa.process.title')} description={t('visa.process.description')} />
          <Timeline items={t('visa.process.steps', { returnObjects: true })} />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow={t('visa.mistakes.eyebrow')} title={t('visa.mistakes.title')} />
            <ul className="mt-8 space-y-4">
              {t('visa.mistakes.items', { returnObjects: true }).map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl bg-red-50 p-4 text-red-950 dark:bg-red-950/40 dark:text-red-100">
                  <AlertCircle className="mt-1 h-5 w-5 flex-none" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionTitle eyebrow={t('visa.recommendations.eyebrow')} title={t('visa.recommendations.title')} />
            <ul className="mt-8 space-y-4">
              {t('visa.recommendations.items', { returnObjects: true }).map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl bg-emerald-50 p-4 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100">
                  <CheckSquare className="mt-1 h-5 w-5 flex-none" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

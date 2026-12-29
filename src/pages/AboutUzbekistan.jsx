import { Banknote, Globe2, HeartPulse, Landmark, Languages, Link as LinkIcon, Map, Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SectionTitle from '../components/SectionTitle.jsx';
import FeatureCard from '../components/FeatureCard.jsx';
import Card from '../components/Card.jsx';

const overviewIcons = [Map, Shield, LinkIcon];
const factIcons = [Banknote, Languages, HeartPulse];

export default function AboutUzbekistan() {
  const { t } = useTranslation();

  return (
    <>
      <section className="section-padding bg-surface">
        <div className="container-page">
          <SectionTitle eyebrow={t('about.eyebrow')} title={t('about.title')} description={t('about.description')} />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {t('about.overviewCards', { returnObjects: true }).map((item, index) => (
            <FeatureCard key={item.title} icon={overviewIcons[index]} title={item.title} description={item.description} />
          ))}
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-page">
          <SectionTitle center eyebrow={t('about.destinations.eyebrow')} title={t('about.destinations.title')} description={t('about.destinations.description')} />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {t('about.destinations.items', { returnObjects: true }).map((item) => (
              <Card key={item.name}>
                <Landmark className="h-8 w-8 text-primary dark:text-blue-300" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-semibold text-ink dark:text-white">{item.name}</h3>
                <p className="mt-3 leading-7 text-muted dark:text-slate-300">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionTitle eyebrow={t('about.facts.eyebrow')} title={t('about.facts.title')} description={t('about.facts.description')} />
          <div className="grid gap-4">
            {t('about.facts.items', { returnObjects: true }).map((item, index) => {
              const Icon = factIcons[index] || Globe2;
              return (
                <div key={item.label} className="flex gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <Icon className="h-7 w-7 flex-none text-accent" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-ink dark:text-white">{item.label}</h3>
                    <p className="mt-1 text-muted dark:text-slate-300">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

import { ArrowRight, Building2, Clock3, FileText, MapPinned, ShieldCheck, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Hero from '../components/Hero.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import FeatureCard from '../components/FeatureCard.jsx';
import AlertBanner from '../components/AlertBanner.jsx';
import Card from '../components/Card.jsx';
import Button from '../components/Button.jsx';
import AnimatedSection from '../components/AnimatedSection.jsx';

const benefitIcons = [Clock3, ShieldCheck, FileText];
const quickIcons = [FileText, Users, MapPinned];

export default function Home() {
  const { t } = useTranslation();
  const benefits = t('home.why.items', { returnObjects: true });
  const quickLinks = t('home.quick.items', { returnObjects: true });

  return (
    <>
      <Hero />
      <AnimatedSection className="section-padding">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionTitle eyebrow={t('home.intro.eyebrow')} title={t('home.intro.title')} description={t('home.intro.description')} />
          <AlertBanner title={t('common.verifyTitle')}>{t('common.verifyText')}</AlertBanner>
        </div>
      </AnimatedSection>

      <section className="section-padding bg-surface">
        <div className="container-page">
          <SectionTitle center eyebrow={t('home.why.eyebrow')} title={t('home.why.title')} description={t('home.why.description')} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {benefits.map((item, index) => (
              <FeatureCard key={item.title} icon={benefitIcons[index]} title={item.title} description={item.description} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page">
          <SectionTitle eyebrow={t('home.quick.eyebrow')} title={t('home.quick.title')} description={t('home.quick.description')} />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {quickLinks.map((item, index) => {
              const Icon = quickIcons[index] || Building2;
              return (
                <Card key={item.title}>
                  <Icon className="h-8 w-8 text-primary dark:text-blue-300" aria-hidden="true" />
                  <h3 className="mt-5 text-xl font-semibold text-ink dark:text-white">{item.title}</h3>
                  <p className="mt-3 leading-7 text-muted dark:text-slate-300">{item.description}</p>
                  <Button to={item.href} variant="secondary" className="mt-6">
                    {t('common.learnMore')} <ArrowRight size={16} aria-hidden="true" />
                  </Button>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-primary py-14 text-white">
        <div className="container-page flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold">{t('home.cta.title')}</h2>
            <p className="mt-3 max-w-2xl text-blue-100">{t('home.cta.description')}</p>
          </div>
          <Button to="/contact" variant="accent">{t('home.cta.button')}</Button>
        </div>
      </section>
    </>
  );
}

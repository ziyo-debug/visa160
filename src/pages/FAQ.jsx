import { useTranslation } from 'react-i18next';
import FAQAccordion from '../components/FAQAccordion.jsx';
import SectionTitle from '../components/SectionTitle.jsx';

export default function FAQ() {
  const { t } = useTranslation();

  return (
    <section className="section-padding bg-surface">
      <div className="container-page max-w-4xl">
        <SectionTitle center eyebrow={t('faq.eyebrow')} title={t('faq.title')} description={t('faq.description')} />
        <div className="mt-12">
          <FAQAccordion items={t('faq.items', { returnObjects: true })} />
        </div>
      </div>
    </section>
  );
}

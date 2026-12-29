import Card from './Card.jsx';

export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <Card>
      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-primary transition duration-300 group-hover:rotate-3 group-hover:scale-110 dark:bg-slate-800 dark:text-blue-300">
        <Icon aria-hidden="true" size={24} />
      </div>
      <h3 className="text-xl font-semibold text-ink dark:text-white">{title}</h3>
      <p className="mt-3 leading-7 text-muted dark:text-slate-300">{description}</p>
    </Card>
  );
}

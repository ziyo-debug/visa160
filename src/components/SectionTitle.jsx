import { motion } from 'framer-motion';

export default function SectionTitle({ eyebrow, title, description, center = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45 }}
      className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      {eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>}
      <h2 className="text-3xl font-bold tracking-tight text-ink dark:text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-lg leading-8 text-muted dark:text-slate-300">{description}</p>}
    </motion.div>
  );
}

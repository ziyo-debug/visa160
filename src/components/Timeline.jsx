import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function Timeline({ items }) {
  return (
    <ol className="relative space-y-6 border-l-2 border-blue-200 pl-7 dark:border-blue-900/70">
      {items.map((item, index) => (
        <motion.li
          key={item.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          className="relative"
        >
          <span className="absolute -left-[2.6rem] top-1.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow-sm ring-4 ring-surface dark:bg-blue-600 dark:ring-slate-900">
            <CheckCircle2 size={16} aria-hidden="true" />
          </span>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-primary/30 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{String(index + 1).padStart(2, '0')}</p>
            <h3 className="mt-2 text-xl font-semibold text-ink dark:text-white">{item.title}</h3>
            <p className="mt-3 leading-7 text-muted dark:text-slate-300">{item.description}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

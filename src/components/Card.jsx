import { motion } from 'framer-motion';
import { cn } from '../utils/cn.js';

export default function Card({ children, className = '', hover = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={hover ? { y: -7, scale: 1.01 } : undefined}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className={cn(
        'group rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition-[color,background-color,border-color,box-shadow] hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:shadow-none dark:hover:border-slate-700 dark:hover:bg-slate-900/90',
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

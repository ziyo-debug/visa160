import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const id = `faq-panel-${index}`;
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-3xl border bg-white shadow-sm transition-colors dark:bg-slate-900 ${
              isOpen
                ? 'border-primary/30 ring-1 ring-primary/10 dark:border-blue-500/40 dark:ring-blue-500/15'
                : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
            }`}
          >
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-ink transition hover:text-primary dark:text-white dark:hover:text-blue-300"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                aria-controls={id}
              >
                <span>{item.question}</span>
                <span
                  className={`inline-flex h-8 w-8 flex-none items-center justify-center rounded-full transition-colors ${
                    isOpen ? 'bg-blue-50 text-primary dark:bg-blue-500/15 dark:text-blue-300' : 'text-muted dark:text-slate-400'
                  }`}
                >
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={id}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 leading-7 text-muted dark:text-slate-300">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

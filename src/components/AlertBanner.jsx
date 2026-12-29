import { AlertTriangle } from 'lucide-react';

export default function AlertBanner({ title, children }) {
  return (
    <aside className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100" role="note">
      <div className="flex gap-4">
        <AlertTriangle className="mt-1 h-6 w-6 flex-none text-accent" aria-hidden="true" />
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="mt-2 leading-7">{children}</p>
        </div>
      </div>
    </aside>
  );
}

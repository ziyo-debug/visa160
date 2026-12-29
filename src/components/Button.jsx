import { Link } from 'react-router-dom';
import { cn } from '../utils/cn.js';

const variants = {
  primary: 'bg-primary text-white hover:bg-primaryDark shadow-soft dark:bg-blue-600 dark:hover:bg-blue-500',
  secondary: 'bg-white text-primary ring-1 ring-primary/15 hover:bg-blue-50 dark:bg-slate-900 dark:text-blue-200 dark:ring-slate-700 dark:hover:bg-slate-800',
  accent: 'bg-accent text-white hover:bg-emerald-700 shadow-soft',
};

export default function Button({ children, to, href, variant = 'primary', className = '', ...props }) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200 active:scale-[0.98] focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100',
    variants[variant],
    className,
  );

  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>;
  if (href) return <a href={href} className={classes} {...props}>{children}</a>;
  return <button className={classes} {...props}>{children}</button>;
}

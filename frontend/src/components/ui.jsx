import { cloneElement, isValidElement } from 'react';

export const Button = ({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  ...props
}) => {
  const variants = {
    primary:
      'border-violet-500 bg-violet-500 text-white hover:bg-violet-400 hover:border-violet-400',
    secondary:
      'border-slate-700 bg-transparent text-slate-200 hover:border-slate-500 hover:bg-white/5',
    ghost: 'border-transparent bg-transparent text-slate-300 hover:bg-white/5 hover:text-white',
    danger:
      'border-slate-700 bg-transparent text-rose-300 hover:border-rose-500/60 hover:bg-rose-500/10',
    success:
      'border-slate-700 bg-transparent text-emerald-300 hover:border-emerald-500/60 hover:bg-emerald-500/10',
  };

  const sizes = {
    sm: 'min-h-[34px] px-3 py-1.5 text-sm',
    md: '',
    lg: 'min-h-12 px-5 py-3',
  };

  return (
    <button
      className={`inline-flex min-h-10.5 items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card = ({ children, className = '', ...props }) => {
  return (
    <section
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 ${className}`}
      {...props}
    >
      {children}
    </section>
  );
};

export const Badge = ({ children, className = '' }) => {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2.5 py-1 text-xs font-bold text-cyan-200 ${className}`}
    >
      {children}
    </span>
  );
};

export const PageHeader = ({ eyebrow, title, description, actions }) => {
  return (
    <header className="mb-8 flex items-end justify-between gap-6 max-md:grid">
      <div>
        {eyebrow && (
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[.16em] text-cyan-300">
            {eyebrow}
          </p>
        )}
        <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-black tracking-tight text-white">
          {title}
        </h1>
        {description && <p className="mt-3 max-w-2xl leading-7 text-slate-400">{description}</p>}
      </div>

      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </header>
  );
};

export const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <Card className="grid justify-items-center gap-3 p-12 text-center">
      {Icon && (
        <div className="inline-flex h-14.5 w-14.5 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300">
          <Icon size={26} />
        </div>
      )}
      <h2 className="text-xl font-extrabold text-white">{title}</h2>
      {description && <p className="max-w-md leading-6 text-slate-500">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </Card>
  );
};

export const Field = ({ label, children, hint, icon }) => {
  const controlClasses =
    'w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-slate-100 placeholder:text-slate-600 outline-none transition focus:border-cyan-300 focus:ring-3 focus:ring-cyan-300/15';
  const inputClasses =
    `${controlClasses} ${icon ? 'pr-12' : ''} ${children?.props?.className || ''}`.trim();

  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold text-slate-200">{label}</span>
      <div className="relative">
        {isValidElement(children) ? cloneElement(children, { className: inputClasses }) : children}
        {icon && (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
            {icon}
          </span>
        )}
      </div>
      {hint && <small className="text-xs text-slate-500">{hint}</small>}
    </label>
  );
};

export const Alert = ({ children, variant = 'error' }) => {
  const variants = { error: 'border-red-200 bg-rose-50 text-rose-700' };
  return (
    <div
      className={`rounded-lg border px-4 py-3 font-semibold ${variants[variant] || variants.error}`}
    >
      {children}
    </div>
  );
};

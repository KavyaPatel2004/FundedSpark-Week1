export function FormCard({
  badge = '',
  title,
  subtitle = '',
  children,
  footer = null,
  className = '',
}) {
  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-8 ${className}`}
    >
      <div className="mb-6">
        {badge && (
          <span className="mb-3 inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            {badge}
          </span>
        )}
        <h1 className="text-2xl font-bold tracking-tight text-white">{title}</h1>
        {subtitle && <p className="mt-1.5 text-sm text-slate-400">{subtitle}</p>}
      </div>
      {children}
      {footer && <div className="mt-6 border-t border-slate-800 pt-5 text-center text-sm text-slate-400">{footer}</div>}
    </div>
  );
}

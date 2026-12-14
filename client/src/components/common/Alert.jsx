import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

const STYLES = {
  error: {
    container: 'border-rose-500/40 bg-rose-500/10 text-rose-200',
    icon: AlertCircle,
    iconColor: 'text-rose-400',
  },
  success: {
    container: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200',
    icon: CheckCircle2,
    iconColor: 'text-emerald-400',
  },
  warning: {
    container: 'border-amber-500/40 bg-amber-500/10 text-amber-200',
    icon: AlertTriangle,
    iconColor: 'text-amber-400',
  },
  info: {
    container: 'border-sky-500/40 bg-sky-500/10 text-sky-200',
    icon: Info,
    iconColor: 'text-sky-400',
  },
};

export function Alert({
  variant = 'error',
  title = '',
  message = '',
  onClose = null,
  className = '',
}) {
  if (!message && !title) return null;

  const config = STYLES[variant] || STYLES.error;
  const Icon = config.icon;

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${config.container} ${className}`}
    >
      <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${config.iconColor}`} aria-hidden="true" />
      <div className="flex-1">
        {title && <p className="font-semibold">{title}</p>}
        {message && <p className={title ? 'mt-0.5 opacity-90' : ''}>{message}</p>}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss alert"
          className="rounded-lg p-1 opacity-70 transition hover:bg-white/10 hover:opacity-100"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

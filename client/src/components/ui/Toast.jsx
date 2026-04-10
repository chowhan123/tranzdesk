import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';

const VARIANTS = {
  success: {
    icon: CheckCircle2,
    iconCls: 'text-emerald-400',
    bar: 'bg-emerald-500',
  },
  error: {
    icon: AlertCircle,
    iconCls: 'text-red-400',
    bar: 'bg-red-500',
  },
  info: {
    icon: Info,
    iconCls: 'text-blue-400',
    bar: 'bg-blue-500',
  },
};

const Toast = ({ toast, dismiss }) => {
  const v = VARIANTS[toast.type] ?? VARIANTS.info;
  const Icon = v.icon;

  return (
    <div className="relative flex items-start gap-3 bg-surface-card border border-surface-border rounded-2xl px-4 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.5)] min-w-[300px] max-w-sm overflow-hidden animate-slide-up pointer-events-auto">
      {/* Left accent bar */}
      <span className={`absolute left-0 top-0 bottom-0 w-0.5 ${v.bar} rounded-l-2xl`} />

      <Icon size={16} className={`shrink-0 mt-0.5 ${v.iconCls}`} />
      <p className="text-sm text-slate-200 flex-1 leading-snug">{toast.message}</p>
      <button
        onClick={() => dismiss(toast.id)}
        className="shrink-0 text-slate-600 hover:text-slate-300 transition-colors mt-0.5"
        aria-label="Dismiss"
      >
        <X size={14} />
      </button>
    </div>
  );
};

export const ToastContainer = ({ toasts, dismiss }) => (
  <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 pointer-events-none" aria-live="polite">
    {toasts.map((t) => (
      <Toast key={t.id} toast={t} dismiss={dismiss} />
    ))}
  </div>
);

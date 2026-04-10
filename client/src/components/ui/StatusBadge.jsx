const CONFIG = {
  NEW: {
    label: 'New',
    dot: 'bg-blue-400',
    cls: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  },
  INVESTIGATING: {
    label: 'Investigating',
    dot: 'bg-amber-400 animate-pulse',
    cls: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  },
  RESOLVED: {
    label: 'Resolved',
    dot: 'bg-emerald-400',
    cls: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  },
};

export const StatusBadge = ({ status, size = 'sm' }) => {
  const c = CONFIG[status] ?? CONFIG.NEW;
  const textSize = size === 'md' ? 'text-xs' : 'text-[11px]';
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-medium border ${textSize} ${c.cls}`}
    >
      <span className={`w-1.5 h-1.5 shrink-0 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
};

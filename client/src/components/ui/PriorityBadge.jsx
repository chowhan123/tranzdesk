const CONFIG = {
  Low: {
    icon: '↓',
    cls: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  },
  Medium: {
    icon: '→',
    cls: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  },
  High: {
    icon: '↑',
    cls: 'bg-red-500/10 text-red-400 border-red-500/20',
  },
};

export const PriorityBadge = ({ priority }) => {
  const c = CONFIG[priority] ?? CONFIG.Low;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${c.cls}`}
    >
      <span className="font-mono text-[10px]">{c.icon}</span>
      {priority}
    </span>
  );
};

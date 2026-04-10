import { Zap, RefreshCw } from 'lucide-react';

export const Header = ({ ticketCount, onRefresh, refreshing }) => (
  <header className="sticky top-0 z-40 border-b border-surface-border bg-surface-card/80 backdrop-blur-xl">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center shadow-glow">
          <Zap size={15} className="text-white" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-semibold text-slate-100 tracking-tight">TranzDesk</span>
          <span className="hidden sm:inline text-xs text-slate-600 font-mono">Merchant Support</span>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Live indicator */}
        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 font-mono bg-surface-elevated border border-surface-border rounded-full px-3 py-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {ticketCount} ticket{ticketCount !== 1 ? 's' : ''}
        </div>

        {/* Refresh */}
        <button
          onClick={onRefresh}
          disabled={refreshing}
          className="btn-icon disabled:opacity-40"
          aria-label="Refresh tickets"
          title="Refresh"
        >
          <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} />
        </button>
      </div>
    </div>
  </header>
);

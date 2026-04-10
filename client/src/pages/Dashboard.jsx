import { useState } from 'react';
import { TicketCheck, Clock, Search, CheckCheck } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { TicketForm } from '../components/tickets/TicketForm';
import { TicketTable } from '../components/tickets/TicketTable';
import { ToastContainer } from '../components/ui/Toast';
import { useTickets } from '../hooks/useTickets';
import { useToast } from '../hooks/useToast';

/* Stat card  */
const StatCard = ({ label, value, Icon, accent }) => (
  <div className="card px-5 py-4 flex items-center gap-4 animate-fade-in">
    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${accent}`}>
      <Icon size={16} className="text-white/90" />
    </div>
    <div>
      <p className="text-xl font-semibold text-slate-100 leading-none">{value}</p>
      <p className="text-xs text-slate-500 mt-1">{label}</p>
    </div>
  </div>
);

/* Filter bar */
const FILTER_OPTIONS = [
  { label: 'All', value: 'ALL' },
  { label: 'New', value: 'NEW' },
  { label: 'Investigating', value: 'INVESTIGATING' },
  { label: 'Resolved', value: 'RESOLVED' },
];

/* Dashboard  */
export const Dashboard = () => {
  const { tickets, loading, error, fetchTickets, addTicket, patchStatus } = useTickets();
  const { toasts, toast, dismiss } = useToast();
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('ALL');

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchTickets();
    setRefreshing(false);
  };

  const handleCreate = async (data) => {
    try {
      await addTicket(data);
      toast('Ticket submitted successfully', 'success');
    } catch (err) {
      const msg =
        err?.response?.data?.errors?.join(', ') ?? 'Failed to create ticket. Try again.';
      toast(msg, 'error');
      throw err; 
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await patchStatus(id, status);
      toast(`Status updated to ${status.toLowerCase().replace('_', ' ')}`, 'success');
    } catch {
      toast('Failed to update status. Try again.', 'error');
    }
  };

  const stats = {
    total: tickets.length,
    new: tickets.filter((t) => t.status === 'NEW').length,
    investigating: tickets.filter((t) => t.status === 'INVESTIGATING').length,
    resolved: tickets.filter((t) => t.status === 'RESOLVED').length,
  };

  const filtered =
    filter === 'ALL' ? tickets : tickets.filter((t) => t.status === filter);

  return (
    <div className="min-h-screen bg-surface-base">
      {/* Background grid */}
      <div className="fixed inset-0 grid-bg pointer-events-none" />

      <Header
        ticketCount={stats.total}
        onRefresh={handleRefresh}
        refreshing={refreshing}
      />

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-7">
        {/* Page title */}
        <div className="animate-fade-in">
          <h1 className="text-xl font-semibold text-slate-100 tracking-tight">
            Support Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Create and manage merchant support inquiries
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Total" value={stats.total} Icon={TicketCheck} accent="bg-accent" />
          <StatCard label="New" value={stats.new} Icon={Clock} accent="bg-blue-500" />
          <StatCard label="Investigating" value={stats.investigating} Icon={Search} accent="bg-amber-500" />
          <StatCard label="Resolved" value={stats.resolved} Icon={CheckCheck} accent="bg-emerald-500" />
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6 items-start">
          {/* Left: Form  */}
          <div className="card p-6 lg:sticky lg:top-24 animate-slide-up">
            <div className="mb-6">
              <h2 className="text-sm font-semibold text-slate-100">New Inquiry</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Our team will respond within 24 hours.
              </p>
            </div>
            <TicketForm onSubmit={handleCreate} />
          </div>

          {/*  Right: Table  */}
          <div className="card overflow-hidden animate-slide-up" style={{ animationDelay: '60ms' }}>
            {/* Table header with filters */}
            <div className="px-5 py-4 border-b border-surface-border flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
              <div className="flex items-center gap-2.5">
                <h2 className="text-sm font-semibold text-slate-100">All Tickets</h2>
                <span className="text-[11px] font-mono text-slate-600 bg-surface-elevated border border-surface-border px-2 py-0.5 rounded-full">
                  {filtered.length}
                </span>
              </div>

              {/* Status filter pills */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setFilter(opt.value)}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-all duration-200
                      ${filter === opt.value
                        ? 'bg-accent/15 border-accent/40 text-accent'
                        : 'bg-surface-elevated border-surface-border text-slate-500 hover:text-slate-300 hover:border-slate-600'
                      }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <TicketTable
              tickets={filtered}
              loading={loading}
              error={error}
              onUpdateStatus={handleStatusUpdate}
            />
          </div>
        </div>
      </main>

      <ToastContainer toasts={toasts} dismiss={dismiss} />
    </div>
  );
};

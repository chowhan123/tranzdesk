import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Inbox, ServerCrash } from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';
import { PriorityBadge } from '../ui/PriorityBadge';
import { Spinner } from '../ui/Spinner';
import { StatusUpdateModal } from './StatusUpdateModal';
import { formatDate, timeAgo } from '../../utils/formatDate';

const PAGE_SIZE = 10;

const EmptyState = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', gap: '12px', textAlign: 'center' }}>
    <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: '#131326', border: '1px solid #1c1c38', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Inbox size={22} color="#334155" />
    </div>
    <p style={{ fontSize: '14px', fontWeight: 500, color: '#475569', margin: 0 }}>No tickets found</p>
    <p style={{ fontSize: '12px', color: '#334155', margin: 0 }}>Submit your first inquiry using the form.</p>
  </div>
);

const ErrorState = ({ message }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', gap: '12px', textAlign: 'center' }}>
    <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <ServerCrash size={22} color="#f87171" />
    </div>
    <p style={{ fontSize: '14px', fontWeight: 500, color: '#f87171', margin: 0 }}>Connection error</p>
    <p style={{ fontSize: '12px', color: '#475569', margin: 0, maxWidth: '280px' }}>{message}</p>
  </div>
);

const LoadingState = () => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px' }}>
    <Spinner size="lg" />
  </div>
);

export const TicketTable = ({ tickets, loading, error, onUpdateStatus }) => {
  const [selected, setSelected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [page, setPage] = useState(1);

  // Reset to page 1 whenever the ticket list changes (e.g. filter applied)
  useEffect(() => { setPage(1); }, [tickets]);

  const totalPages = Math.max(1, Math.ceil(tickets.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const pageTickets = tickets.slice(start, start + PAGE_SIZE);

  const openModal = (ticket) => { setSelected(ticket); setModalOpen(true); };
  const closeModal = () => setModalOpen(false);

  if (loading) return <LoadingState />;
  if (error)   return <ErrorState message={error} />;
  if (!tickets.length) return <EmptyState />;

  return (
    <>
      {/* ── Desktop Table ───────────────────────────────── */}
      <div className="hidden md:block overflow-x-auto">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #1c1c38' }}>
              {['Subject', 'Priority', 'Status', 'Created', ''].map((h) => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', fontWeight: 600, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageTickets.map((ticket, i) => (
              <tr
                key={ticket._id}
                className="group"
                style={{
                  borderBottom: '1px solid rgba(28,28,56,0.6)',
                  transition: 'background 0.15s',
                  animationDelay: `${i * 35}ms`,
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(19,19,38,0.4)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '14px 16px', maxWidth: '220px' }}>
                  <p style={{ fontSize: '13px', fontWeight: 500, color: '#e2e8f0', margin: '0 0 3px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ticket.subject}</p>
                  <p style={{ fontSize: '11px', color: '#475569', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ticket.message}</p>
                </td>
                <td style={{ padding: '14px 16px' }}><PriorityBadge priority={ticket.priority} /></td>
                <td style={{ padding: '14px 16px' }}><StatusBadge status={ticket.status} /></td>
                <td style={{ padding: '14px 16px' }}>
                  <p style={{ fontSize: '12px', color: '#94a3b8', margin: '0 0 2px' }}>{timeAgo(ticket.createdAt)}</p>
                  <p style={{ fontSize: '10px', color: '#334155', margin: 0, fontFamily: 'monospace' }}>{formatDate(ticket.createdAt)}</p>
                </td>
                <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                  <button
                    onClick={() => openModal(ticket)}
                    className="opacity-0 group-hover:opacity-100"
                    style={{
                      fontSize: '11px', fontWeight: 500, color: '#6366f1',
                      background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)',
                      padding: '5px 10px', borderRadius: '6px', cursor: 'pointer',
                      display: 'inline-flex', alignItems: 'center', gap: '4px',
                      transition: 'all 0.15s',
                    }}
                  >
                    Update <ChevronRight size={11} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Mobile Cards ────────────────────────────────── */}
      <div className="md:hidden" style={{ borderTop: '1px solid #1c1c38' }}>
        {pageTickets.map((ticket) => (
          <div key={ticket._id} style={{ padding: '14px 16px', borderBottom: '1px solid rgba(28,28,56,0.6)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
              <p style={{ fontSize: '13px', fontWeight: 500, color: '#e2e8f0', margin: 0, flex: 1, lineHeight: 1.4 }}>{ticket.subject}</p>
              <PriorityBadge priority={ticket.priority} />
            </div>
            <p style={{ fontSize: '11px', color: '#475569', margin: '0 0 10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{ticket.message}</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <StatusBadge status={ticket.status} />
                <span style={{ fontSize: '11px', color: '#475569' }}>{timeAgo(ticket.createdAt)}</span>
              </div>
              <button
                onClick={() => openModal(ticket)}
                style={{ fontSize: '11px', fontWeight: 500, color: '#6366f1', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer' }}
              >
                Update
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── Pagination bar ──────────────────────────────── */}
      {totalPages > 1 && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '12px 16px', borderTop: '1px solid #1c1c38',
        }}>
          {/* Info */}
          <span style={{ fontSize: '12px', color: '#475569' }}>
            Showing <span style={{ color: '#94a3b8', fontWeight: 500 }}>{start + 1}–{Math.min(start + PAGE_SIZE, tickets.length)}</span> of <span style={{ color: '#94a3b8', fontWeight: 500 }}>{tickets.length}</span> tickets
          </span>

          {/* Page buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {/* Prev */}
            <button
              onClick={() => setPage((p) => p - 1)}
              disabled={page === 1}
              style={{
                width: '32px', height: '32px', borderRadius: '8px', border: '1px solid #1c1c38',
                background: page === 1 ? 'transparent' : '#131326',
                color: page === 1 ? '#334155' : '#94a3b8',
                cursor: page === 1 ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.15s',
              }}
            >
              <ChevronLeft size={14} />
            </button>

            {/* Page numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                style={{
                  width: '32px', height: '32px', borderRadius: '8px', fontSize: '12px', fontWeight: 500,
                  border: p === page ? '1px solid rgba(99,102,241,0.5)' : '1px solid #1c1c38',
                  background: p === page ? 'rgba(99,102,241,0.15)' : '#131326',
                  color: p === page ? '#818cf8' : '#475569',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}
              >
                {p}
              </button>
            ))}

            {/* Next */}
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page === totalPages}
              style={{
                width: '32px', height: '32px', borderRadius: '8px', border: '1px solid #1c1c38',
                background: page === totalPages ? 'transparent' : '#131326',
                color: page === totalPages ? '#334155' : '#94a3b8',
                cursor: page === totalPages ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.15s',
              }}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* ── Modal ───────────────────────────────────────── */}
      <StatusUpdateModal
        ticket={selected}
        open={modalOpen}
        onClose={closeModal}
        onUpdate={onUpdateStatus}
      />
    </>
  );
};

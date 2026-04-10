import { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Spinner } from '../ui/Spinner';
import { Check } from 'lucide-react';

const STATUSES = [
  { value: 'NEW',           label: 'New',           color: '#60a5fa', bg: 'rgba(59,130,246,0.1)',  border: 'rgba(59,130,246,0.25)' },
  { value: 'INVESTIGATING', label: 'Investigating',  color: '#fbbf24', bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.25)' },
  { value: 'RESOLVED',      label: 'Resolved',       color: '#34d399', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' },
];

export const StatusUpdateModal = ({ ticket, open, onClose, onUpdate }) => {
  const [selected, setSelected] = useState(ticket?.status ?? 'NEW');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (ticket) setSelected(ticket.status);
  }, [ticket]);

  const handleConfirm = async () => {
    if (selected === ticket?.status) return onClose();
    setLoading(true);
    try {
      await onUpdate(ticket._id, selected);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  if (!ticket) return null;

  return (
    <Modal open={open} onClose={onClose} title="Update Status">

      {/* Ticket name — single compact line */}
      <div style={{
        background: '#131326',
        border: '1px solid #1c1c38',
        borderRadius: '8px',
        padding: '10px 12px',
        marginBottom: '14px',
      }}>
        <p style={{ fontSize: '10px', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 3px', fontWeight: 600 }}>Ticket</p>
        <p style={{ fontSize: '12px', color: '#e2e8f0', fontWeight: 500, margin: 0, lineHeight: 1.3,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
        }}>{ticket.subject}</p>
      </div>

      {/* Status options — compact rows */}
      <p style={{ fontSize: '10px', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, margin: '0 0 8px' }}>
        Select status
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
        {STATUSES.map((s) => {
          const active = selected === s.value;
          return (
            <button
              key={s.value}
              type="button"
              onClick={() => setSelected(s.value)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 12px',
                borderRadius: '8px',
                cursor: 'pointer',
                border: active ? '1px solid rgba(99,102,241,0.45)' : '1px solid #1c1c38',
                background: active ? 'rgba(99,102,241,0.07)' : '#131326',
                transition: 'all 0.12s',
                width: '100%',
              }}
            >
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                padding: '3px 10px', borderRadius: '20px',
                background: s.bg, border: `1px solid ${s.border}`,
                color: s.color, fontSize: '12px', fontWeight: 500,
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: s.color, flexShrink: 0 }} />
                {s.label}
              </span>

              {active && (
                <span style={{
                  width: '18px', height: '18px', borderRadius: '50%',
                  background: '#6366f1', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', flexShrink: 0,
                }}>
                  <Check size={10} color="white" strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Buttons */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        <button
          type="button"
          onClick={onClose}
          style={{
            padding: '9px', borderRadius: '8px', fontSize: '13px', fontWeight: 500,
            background: 'transparent', border: '1px solid #1c1c38',
            color: '#94a3b8', cursor: 'pointer',
          }}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          disabled={loading || selected === ticket.status}
          style={{
            padding: '9px', borderRadius: '8px', fontSize: '13px', fontWeight: 500,
            background: (loading || selected === ticket.status) ? 'rgba(99,102,241,0.35)' : '#6366f1',
            border: 'none', color: '#fff',
            cursor: (loading || selected === ticket.status) ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
          }}
        >
          {loading && <Spinner size="sm" />}
          {loading ? 'Saving…' : 'Confirm'}
        </button>
      </div>

    </Modal>
  );
};

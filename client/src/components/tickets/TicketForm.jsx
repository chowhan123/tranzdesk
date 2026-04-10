import { useState } from 'react';
import { Send, AlertCircle } from 'lucide-react';
import { Spinner } from '../ui/Spinner';

const PRIORITIES = ['Low', 'Medium', 'High'];

const PRIORITY_ACTIVE_CLS = {
  Low: 'border-slate-400 bg-slate-400/10 text-slate-300',
  Medium: 'border-amber-400 bg-amber-400/10 text-amber-300',
  High: 'border-red-400 bg-red-400/10 text-red-300',
};

const INIT = { subject: '', message: '', priority: 'Medium' };

export const TicketForm = ({ onSubmit }) => {
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.subject.trim()) e.subject = 'Subject is required';
    else if (form.subject.trim().length > 200) e.subject = 'Max 200 characters';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length > 2000) e.message = 'Max 2000 characters';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);

    setSubmitting(true);
    try {
      await onSubmit(form);
      setForm(INIT);
      setErrors({});
    } finally {
      setSubmitting(false);
    }
  };

  const setField = (field) => (e) => {
    setForm((p) => ({ ...p, [field]: e.target.value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Subject */}
      <div>
        <label className="field-label">Subject</label>
        <input
          type="text"
          value={form.subject}
          onChange={setField('subject')}
          placeholder="Briefly describe your issue…"
          className={`field ${errors.subject ? 'field-error' : ''}`}
          maxLength={200}
        />
        {errors.subject && (
          <p className="mt-1.5 flex items-center gap-1 text-[11px] text-red-400">
            <AlertCircle size={11} /> {errors.subject}
          </p>
        )}
      </div>

      {/* Priority selector */}
      <div>
        <label className="field-label">Priority</label>
        <div className="grid grid-cols-3 gap-2">
          {PRIORITIES.map((p) => {
            const active = form.priority === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, priority: p }))}
                className={`py-2.5 rounded-xl text-sm font-medium border transition-all duration-200
                  ${active
                    ? PRIORITY_ACTIVE_CLS[p]
                    : 'border-surface-border text-slate-500 hover:text-slate-300 hover:border-slate-600 bg-surface-elevated'
                  }`}
              >
                {p}
              </button>
            );
          })}
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="field-label">
          Message
          <span className="ml-auto font-normal normal-case tracking-normal text-slate-600 float-right">
            {form.message.length}/2000
          </span>
        </label>
        <textarea
          value={form.message}
          onChange={setField('message')}
          placeholder="Describe your issue in detail…"
          rows={6}
          maxLength={2000}
          className={`field resize-none ${errors.message ? 'field-error' : ''}`}
        />
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1 text-[11px] text-red-400">
            <AlertCircle size={11} /> {errors.message}
          </p>
        )}
      </div>

      <button type="submit" disabled={submitting} className="btn-primary w-full">
        {submitting ? <Spinner size="sm" /> : <Send size={14} />}
        {submitting ? 'Submitting…' : 'Submit Ticket'}
      </button>
    </form>
  );
};

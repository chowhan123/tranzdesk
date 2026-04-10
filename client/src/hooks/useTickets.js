import { useState, useEffect, useCallback } from 'react';
import * as api from '../api/tickets';

export const useTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTickets = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.getTickets();
      setTickets(res.data);
    } catch {
      setError('Failed to load tickets. Make sure the backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const addTicket = useCallback(async (data) => {
    const res = await api.createTicket(data);
    setTickets((prev) => [res.data, ...prev]);
    return res.data;
  }, []);

  const patchStatus = useCallback(async (id, status) => {
    const res = await api.updateTicketStatus(id, status);
    setTickets((prev) => prev.map((t) => (t._id === id ? res.data : t)));
    return res.data;
  }, []);

  return { tickets, loading, error, fetchTickets, addTicket, patchStatus };
};

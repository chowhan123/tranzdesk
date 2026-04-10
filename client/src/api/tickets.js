import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

const http = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const getTickets = () =>
  http.get('/tickets').then((r) => r.data);

export const createTicket = (payload) =>
  http.post('/tickets', payload).then((r) => r.data);

export const updateTicketStatus = (id, status) =>
  http.patch(`/tickets/${id}`, { status }).then((r) => r.data);

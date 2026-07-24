import api from './api';

export const createTicket = (data) => {
  return api.post('/tickets/create/', data);
};

export const listTickets = () => {
  return api.get('/tickets/list/');
};

export const updateTicket = (ticketId, data) => {
  return api.patch(`/tickets/update/${ticketId}/`, data);
};
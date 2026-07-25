import api from './api';

export const createTicket = (data) => {
  return api.post('/tickets/create/', data);
};

export const listTickets = (filters = {}) => {
  const params = new URLSearchParams();
  Object.keys(filters).forEach((key) => {
    if (filters[key]) params.append(key, filters[key]);
  });
  return api.get(`/tickets/list/?${params.toString()}`);
};

export const updateTicket = (ticketId, data) => {
  return api.patch(`/tickets/update/${ticketId}/`, data);
};
import api from './api';

export const getMessages = (ticketId) => {
  return api.get(`/chat/messages/${ticketId}/`);
};

export const getWebSocketURL = (ticketId) => {
  return `wss://ai-customer-support-platform-fbti.onrender.com/ws/chat/${ticketId}/`;
};

export const getReplySuggestions = (ticketId) => {
  return api.get(`/tickets/suggestions/${ticketId}/`);
};
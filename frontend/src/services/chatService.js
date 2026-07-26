import api from './api';

export const getMessages = (ticketId) => {
  return api.get(`/chat/messages/${ticketId}/`);
};

export const getWebSocketURL = (ticketId) => {
  return `ws://127.0.0.1:8000/ws/chat/${ticketId}/`;
};

export const getReplySuggestions = (ticketId) => {
  return api.get(`/tickets/suggestions/${ticketId}/`);
};
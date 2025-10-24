// lib/api.js
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Player APIs
export const playerAPI = {
  getAll: (params) => api.get('/players', { params }),
  getOne: (id) => api.get(`/players/${id}`),
  getStats: (id) => api.get(`/players/${id}/stats`),
  getMatches: (id) => api.get(`/players/${id}/matches`),
};

// Event APIs
export const eventAPI = {
  getAll: (params) => api.get('/events', { params }),
  getOne: (id) => api.get(`/events/${id}`),
  getLeaderboard: (id) => api.get(`/events/${id}/leaderboard`),
  getParticipants: (id) => api.get(`/events/${id}/participants`),
  getSummary: (id) => api.get(`/events/${id}/summary`),
};

// Match APIs
export const matchAPI = {
  getAll: (params) => api.get('/matches', { params }),
  getOne: (id) => api.get(`/matches/${id}`),
  getUpcoming: () => api.get('/matches/upcoming'),
  getParticipants: (id) => api.get(`/matches/${id}/participants`),
};

// Team APIs
export const teamAPI = {
  getAll: (params) => api.get('/teams', { params }),
  getOne: (id) => api.get(`/teams/${id}`),
  getMembers: (id) => api.get(`/teams/${id}/members`),
  getPerformance: (id) => api.get(`/teams/${id}/performance`),
};

export default api;
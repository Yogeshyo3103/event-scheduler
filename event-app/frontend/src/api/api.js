import axios from "axios";

// Base URL from Vite env variable, fallback to localhost
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE,
});

// Set Authorization header if token exists
export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
}

// ===== Auth Endpoints =====
export const signup = (data) => api.post("/auth/signup", data);
export const login = (data) => api.post("/auth/login", data);

// ===== Events Endpoints =====
export const getEvents = () => api.get("/events");
export const createEvent = (data) => api.post("/events", data);
export const getEvent = (id) => api.get(`/events/${id}`);
export const updateEvent = (id, data) => api.put(`/events/${id}`, data);
export const deleteEvent = (id) => api.delete(`/events/${id}`);

// ===== RSVP Endpoints =====
export const joinEvent = (id) => api.post(`/rsvps/${id}/join`);
export const leaveEvent = (id) => api.post(`/rsvps/${id}/leave`);

// Export axios instance
export default api;

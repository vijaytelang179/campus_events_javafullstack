import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const API = axios.create({
    baseURL: API_BASE_URL,
});

// 1. Fetch all campus events
export const fetchEvents = () => API.get('/events');

// 2. Fetch a single event's details
export const fetchEventById = (id) => API.get(`/events/${id}`);

// 3. Register/Book a ticket for an event
export const bookTicket = (eventId, studentId) => 
    API.post(`/registrations?eventId=${eventId}&studentId=${studentId}`);

export const loginUser = (credentials) => API.post('/auth/login', credentials);
export const deleteEvent = (id) => API.delete(`/events/${id}`);
export const updateEvent = (id, eventData) => API.put(`/events/${id}`, eventData);
export const fetchStudentBookings = (studentId) => API.get(`/registrations/student/${studentId}`);
export const registerUser = (userData) => API.post('/users/register', userData);
// Add this line along with your other exports at the bottom of src/services/api.js
export const createEvent = (eventData, organizerId) => 
    API.post(`/events?organizerId=${organizerId}`, eventData);


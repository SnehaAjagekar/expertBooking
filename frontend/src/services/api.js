import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getExperts = (page = 1, limit = 10, category = '', search = '') => {
  const params = { page, limit };
  if (category) params.category = category;
  if (search) params.search = search;
  return api.get('/experts', { params });
};

export const getExpertById = (id) => {
  return api.get(`/experts/${id}`);
};

export const createBooking = (bookingData) => {
  return api.post('/bookings', bookingData);
};

export const updateBookingStatus = (bookingId, status) => {
  return api.patch(`/bookings/${bookingId}/status`, { status });
};

export const getMyBookings = (email) => {
  return api.get('/bookings', { params: { email } });
};

export default api;

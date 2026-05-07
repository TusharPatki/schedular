import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL||"https://meetup-scheduler-07vt.onrender.com" ;

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const bookingAPI = {
  getAvailableSlots: async (date) => {
    try {
      const response = await api.get('/slots', { params: { date } });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createBooking: async (bookingData) => {
    try {
      const response = await api.post('/book', bookingData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getAllBookings: async () => {
    try {
      const response = await api.get('/admin/bookings');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getSlotConfig: async (date) => {
    try {
      const response = await api.get('/admin/slots/config', { params: { date } });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateSlotConfig: async (date, slots) => {
    try {
      const response = await api.put('/admin/slots/config', { date, slots });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateBookingStatus: async (id, status) => {
    try {
      const response = await api.put(`/admin/bookings/${id}/status`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

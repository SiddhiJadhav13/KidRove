import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const submitEnquiry = async (data) => {
  try {
    const response = await api.post('/enquiry', data);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || 'Submission failed');
    }
    throw new Error('Server connection failed. Please try again.');
  }
};

export const fetchEnquiries = async () => {
  try {
    const response = await api.get('/enquiry');
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || 'Failed to fetch enquiries');
    }
    throw new Error('Server connection failed.');
  }
};

export default api;

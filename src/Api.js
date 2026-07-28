import axios from 'axios';

// In local development, Vite proxies /api requests to the Django backend.
// For production, set VITE_API_URL (or VITE_BASE_URL) to your deployed backend URL, e.g.:
//   VITE_API_URL=https://my-portfolio-backend-1-cchu.onrender.com/api
const baseURL = import.meta.env.VITE_API_URL || import.meta.env.VITE_BASE_URL || '/api';

const API = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getData = async (endpoint) => {
  try {
    const res = await API.get(endpoint);
    return res.data;
  } catch (err) {
    console.error('GET error:', err);
    throw err;
  }
};

export const postData = async (endpoint, payload) => {
  try {
    const res = await API.post(endpoint, payload);
    return res.data;
  } catch (err) {
    console.error('POST error:', err);
    throw err;
  }
};

export default API;

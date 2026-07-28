import axios from 'axios';

// Set VITE_API_URL in your .env (local) and in Render's frontend env vars
// (production) to point at your deployed Django backend, e.g.:
//   VITE_API_URL=https://your-backend.onrender.com/api/
const baseURL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/';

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

import axios from 'axios';

const API_URL = 'http://localhost:8080/api/users';

const getHeaders = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
});

export const getProfile = async () => {
  const res = await axios.get(`${API_URL}/profile`, getHeaders());
  return res.data;
};

export const updateProfile = async (data) => {
  const res = await axios.put(`${API_URL}/profile`, data, getHeaders());
  return res.data;
};
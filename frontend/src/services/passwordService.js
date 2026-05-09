import axios from 'axios';

const API_URL = 'http://localhost:8080/api/users';

const getHeaders = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
});

export const changePassword = async (data) => {
  const res = await axios.put(`${API_URL}/change-password`, data, getHeaders());
  return res.data;
};
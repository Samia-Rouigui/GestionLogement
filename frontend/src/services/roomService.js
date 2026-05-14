import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Ajoute automatiquement le token JWT à chaque requête
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getAllRooms  = ()         => API.get('/rooms');
export const getRoomById = (id)        => API.get(`/rooms/${id}`);
export const createRoom  = (data)      => API.post('/rooms', data);
export const updateRoom  = (id, data)  => API.put(`/rooms/${id}`, data);
export const deleteRoom  = (id)        => API.delete(`/rooms/${id}`);
export const getMyRooms  = ()          => API.get('/rooms/my-rooms');
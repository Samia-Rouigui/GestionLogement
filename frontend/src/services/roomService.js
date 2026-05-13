// import axios from 'axios';

// const API = axios.create({
//   baseURL: 'http://localhost:8080/api',
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // ✅ Intercepteur : ajoute automatiquement le token JWT à chaque requête
// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export const getAllRooms  = ()          => API.get('/rooms');
// export const getRoomById = (id)         => API.get(`/rooms/${id}`);
// export const createRoom  = (data)       => API.post('/rooms', data);
// export const updateRoom  = (id, data)   => API.put(`/rooms/${id}`, data);
// export const deleteRoom  = (id)         => API.delete(`/rooms/${id}`);
import axios from 'axios';

const API = 'http://localhost:8080/api/rooms';

// Ajoute le token JWT dans les headers
const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getAllRooms = () => axios.get(API);
export const getRoomById = (id) => axios.get(`${API}/${id}`);
export const createRoom = (room) => axios.post(API, room, { headers: getAuthHeaders() });
export const updateRoom = (id, room) => axios.put(`${API}/${id}`, room, { headers: getAuthHeaders() });
export const deleteRoom = (id) => axios.delete(`${API}/${id}`, { headers: getAuthHeaders() });

// ← NOUVEAU : Chambres de l'owner connecté
export const getMyRooms = () => axios.get(`${API}/my-rooms`, { headers: getAuthHeaders() });

import api from './axiosConfig';

export const createRequest       = (dto)           => api.post('/api/requests', dto);
export const getStudentRequests  = ()              => api.get('/api/requests/student');
export const getOwnerRequests    = ()              => api.get('/api/requests/owner');
export const updateRequestStatus = (id, status)    =>
  api.put(`/api/requests/${id}/status?status=${status}`);
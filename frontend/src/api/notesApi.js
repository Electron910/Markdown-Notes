import api from './axios';

export const notesApi = {
  getAll: (params = {}) => api.get('/notes', { params }),
  getById: (id) => api.get(`/notes/${id}`),
  create: (data) => api.post('/notes', data),
  update: (id, data) => api.put(`/notes/${id}`, data),
  delete: (id) => api.delete(`/notes/${id}`),
  getVersions: (id) => api.get(`/notes/${id}/versions`),
  restoreVersion: (noteId, versionId) =>
    api.post(`/notes/${noteId}/versions/${versionId}/restore`),
};
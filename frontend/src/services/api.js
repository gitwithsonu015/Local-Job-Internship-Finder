import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  forgotPassword: (data) => api.post('/auth/forgot-password', data),
  resetPassword: (data) => api.post('/auth/reset-password', data),
};

export const jobAPI = {
  getJobs: () => api.get('/jobs'),
  getJob: (id) => api.get(`/jobs/${id}`),
  createJob: (data) => api.post('/jobs', data),
  getMyJobs: () => api.get('/jobs/my-jobs'),
  updateJob: (id, data) => api.put(`/jobs/${id}`, data),
  deleteJob: (id) => api.delete(`/jobs/${id}`),
};

export const applicationAPI = {
  applyForJob: (jobId) => api.post(`/applications/${jobId}/apply`),
  getMyApplications: () => api.get('/applications/my-applications'),
  getApplicationsForMyJobs: () => api.get('/applications/my-jobs'),
  updateApplicationStatus: (id, status) => api.put(`/applications/${id}/status`, { status }),
};

export const adminAPI = {
  getEmployers: () => api.get('/admin/employers'),
  verifyEmployer: (id) => api.put(`/admin/employers/${id}/verify`),
  rejectEmployer: (id) => api.put(`/admin/employers/${id}/reject`),
};

export default api;

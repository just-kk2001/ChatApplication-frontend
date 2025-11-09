import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Posts
export const postsAPI = {
  getAll: () => api.get('/posts/getall'),
  create: (formData) => api.post('/posts/create', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  like: (postId) => api.post(`/posts/${postId}/like`),
};

// Comments
export const commentsAPI = {
  add: (postId, text) => api.post(`/posts/${postId}/comments`, { text }),
  get: (postId) => api.get(`/posts/${postId}/comments`),
  delete: (commentId) => api.delete(`/posts/comments/${commentId}`),
  edit: (commentId, text) => api.put(`/posts/comments/${commentId}`, { text }),
  like: (commentId) => api.post(`/posts/comments/${commentId}/like`),
};

export default api;

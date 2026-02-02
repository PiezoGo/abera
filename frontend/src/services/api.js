import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('abera_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('abera_token');
      if (window.location.pathname.startsWith('/admin')) {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(err);
  }
);

export const getCategories = (params) => api.get('/categories/', { params });
export const getCategory = (slug) => api.get(`/categories/${slug}/`);
export const getProducts = (params) => api.get('/products/', { params });
export const getProduct = (slug) => api.get(`/products/${slug}/`);
export const getConfig = () => api.get('/config/');
export const getSitemap = () => api.get('/sitemap/', { headers: { Accept: 'application/xml' } });
export const getAnalytics = () => api.get('/analytics/');
export const logInquiry = (data) => api.post('/log-inquiry/', data);
export const login = (username, password) => api.post('/auth/login/', { username, password });

// Admin CRUD (require auth)
export const createProduct = (data) => {
  const formData = new FormData();
  Object.keys(data).forEach((k) => {
    if (data[k] != null && k !== 'image') formData.append(k, data[k]);
    if (k === 'image' && data[k]) formData.append('image', data[k]);
  });
  return api.post('/products/', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
};
export const updateProduct = (slug, data) => {
  const formData = new FormData();
  Object.keys(data).forEach((k) => {
    if (data[k] != null && k !== 'image') formData.append(k, data[k]);
    if (k === 'image' && data[k]) formData.append('image', data[k]);
  });
  return api.patch(`/products/${slug}/`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
};
export const deleteProduct = (slug) => api.delete(`/products/${slug}/`);
export const createCategory = (data) => api.post('/categories/', data);
export const updateCategory = (slug, data) => api.patch(`/categories/${slug}/`, data);
export const deleteCategory = (slug) => api.delete(`/categories/${slug}/`);
export const getDiscounts = () => api.get('/discounts/');
export const createDiscount = (data) => api.post('/discounts/', data);
export const updateDiscount = (id, data) => api.patch(`/discounts/${id}/`, data);
export const deleteDiscount = (id) => api.delete(`/discounts/${id}/`);

export default api;

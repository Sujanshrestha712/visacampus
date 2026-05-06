import axios from 'axios';

const API = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add auth token to requests
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('vc_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Response interceptor for error handling
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('vc_token');
            localStorage.removeItem('vc_user');
        }
        return Promise.reject(error);
    }
);

// Auth APIs
export const authAPI = {
    login: (data) => API.post('/auth/login', data),
    register: (data) => API.post('/auth/register', data),
    getMe: () => API.get('/auth/me'),
};

// University APIs
export const universityAPI = {
    getAll: (params) => API.get('/universities', { params }),
    getById: (id) => API.get(`/universities/${id}`),
    getCountries: () => API.get('/universities/countries/list'),
    create: (data) => API.post('/universities', data),
    update: (id, data) => API.put(`/universities/${id}`, data),
    delete: (id) => API.delete(`/universities/${id}`),
    recommendSmart: (params) => API.get('/universities/recommend-smart', { params }),
};

// Contact APIs
export const contactAPI = {
    submit: (data) => API.post('/contacts', data),
    getAll: (params) => API.get('/contacts', { params }),
    update: (id, data) => API.put(`/contacts/${id}`, data),
    delete: (id) => API.delete(`/contacts/${id}`),
};

// Testimonial APIs
export const testimonialAPI = {
    getAll: () => API.get('/testimonials'),
    getAllAdmin: () => API.get('/testimonials/all'),
    create: (data) => API.post('/testimonials', data),
    update: (id, data) => API.put(`/testimonials/${id}`, data),
    delete: (id) => API.delete(`/testimonials/${id}`),
};

// Carousel APIs
export const carouselAPI = {
    getAll: () => API.get('/carousels'),
    getAllAdmin: () => API.get('/carousels/all'),
    create: (data) => API.post('/carousels', data),
    update: (id, data) => API.put(`/carousels/${id}`, data),
    delete: (id) => API.delete(`/carousels/${id}`),
};

// Newsletter APIs
export const newsletterAPI = {
    subscribe: (email) => API.post('/newsletters', { email }),
    getAll: () => API.get('/newsletters'),
};

// Dashboard APIs
export const dashboardAPI = {
    getStats: () => API.get('/dashboard/stats'),
};

export default API;

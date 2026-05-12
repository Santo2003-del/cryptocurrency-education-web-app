import axios from 'axios';

export const BASE_URL = 'http://localhost:5050';
export const API_URL = `${BASE_URL}/api`;
export const STORAGE_URL = BASE_URL;

// Create axios instance
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to add the auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle complete token expiry/auth errors
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response && error.response.status === 401) {
            // Clear token and redirect to login if unauthorized
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            // Only redirect if we are not already on the login/register page
            if (window.location.pathname !== '/signin' && window.location.pathname !== '/register') {
                window.location.href = '/signin';
            }
        }
        return Promise.reject(error);
    }
);

export default api;

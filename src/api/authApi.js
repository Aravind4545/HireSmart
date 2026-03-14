import axiosInstance from './axiosInstance';

export const login = (credentials) =>
    axiosInstance.post('/api/users/login', credentials);

export const register = (userData) =>
    axiosInstance.post('/api/users/register', userData);

// services/authService.js
import api from './api';

export const login = async (mobile, password) => {
    try {
        const response = await api.post('/user/login', {
            mobile,
            password,
        });

        if (response.data.status && response.data.code === 200) {
            return {
                success: true,
                token: response.data.token,
                user: response.data.data,
                message: response.data.message,
            };
        } else {
            return {
                success: false,
                message: response.data.message || 'Login failed',
            };
        }
    } catch (error) {
        console.error('Login error:', error);

        if (error.response) {
            return {
                success: false,
                message: error.response.data?.message || 'Invalid credentials',
            };
        } else if (error.request) {
            return {
                success: false,
                message: 'Network error. Please check your internet connection.',
            };
        } else {
            return {
                success: false,
                message: 'An unexpected error occurred. Please try again.',
            };
        }
    }
};
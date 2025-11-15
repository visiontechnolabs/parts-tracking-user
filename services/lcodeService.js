// services/lcodeService.js
import api from './api';

export const getLCodes = async () => {
    try {
        const response = await api.get('/user/list_lcodes');

        if (response.data.status && response.data.code === 200) {
            return {
                success: true,
                lcodes: response.data.data || [],
                message: response.data.message,
            };
        } else {
            return {
                success: false,
                lcodes: [],
                message: response.data.message || 'Failed to fetch L Codes',
            };
        }
    } catch (error) {
        console.error('Get L Codes error:', error);

        if (error.response && error.response.status === 404) {
            return {
                success: true,
                lcodes: [],
                message: error.response.data?.message || 'No L Codes found',
            };
        }

        if (error.response) {
            return {
                success: false,
                lcodes: [],
                message: error.response.data?.message || 'Failed to fetch L Codes',
            };
        } else if (error.request) {
            return {
                success: false,
                lcodes: [],
                message: 'Network error. Please check your internet connection.',
            };
        } else {
            return {
                success: false,
                lcodes: [],
                message: 'An unexpected error occurred. Please try again.',
            };
        }
    }
};

export const addLCode = async (title, code) => {
    try {
        const response = await api.post('/user/add_lcode', {
            title,
            code,
        });

        if (response.data.status && response.data.code === 200) {
            return {
                success: true,
                lcode: response.data.data,
                message: response.data.message,
            };
        } else {
            return {
                success: false,
                message: response.data.message || 'Failed to add L Code',
            };
        }
    } catch (error) {
        console.error('Add L Code error:', error);

        if (error.response) {
            return {
                success: false,
                message: error.response.data?.message || 'Failed to add L Code',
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

export const getChildCodes = async (parentId) => {
    try {
        const response = await api.get(`/user/get_childcodes/${parentId}`);

        if (response.data.status && response.data.code === 200) {
            return {
                success: true,
                childCodes: response.data.data || [],
                count: response.data.count || 0,
                message: response.data.message,
            };
        } else {
            return {
                success: false,
                childCodes: [],
                count: 0,
                message: response.data.message || 'Failed to fetch child codes',
            };
        }
    } catch (error) {
        console.error('Get child codes error:', error);

        if (error.response && error.response.status === 404) {
            return {
                success: true,
                childCodes: [],
                count: 0,
                message: error.response.data?.message || 'No child codes found',
            };
        }

        if (error.response) {
            return {
                success: false,
                childCodes: [],
                count: 0,
                message: error.response.data?.message || 'Failed to fetch child codes',
            };
        } else if (error.request) {
            return {
                success: false,
                childCodes: [],
                count: 0,
                message: 'Network error. Please check your internet connection.',
            };
        } else {
            return {
                success: false,
                childCodes: [],
                count: 0,
                message: 'An unexpected error occurred. Please try again.',
            };
        }
    }
};

export const addChildCode = async (parentId, code) => {
    try {
        const response = await api.post('/user/add_childcode', {
            parent_id: parentId,
            code,
        });

        if (response.data.status && response.data.code === 200) {
            return {
                success: true,
                childCode: response.data.data,
                message: response.data.message,
            };
        } else {
            return {
                success: false,
                message: response.data.message || 'Failed to add child code',
            };
        }
    } catch (error) {
        console.error('Add child code error:', error);

        if (error.response) {
            return {
                success: false,
                message: error.response.data?.message || 'Failed to add child code',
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
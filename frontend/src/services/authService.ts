import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const authService = {
  getLoginUrl: async () => {
    try {
      const response = await axios.get(`${API_URL}/api/auth/login`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to get login URL');
    }
  },

  handleCallback: (params: URLSearchParams) => {
    const token = params.get('access_token');
    const sheetId = params.get('sheet_id');
    const success = params.get('success');

    if (success === 'true' && token && sheetId) {
      localStorage.setItem('access_token', token);
      localStorage.setItem('sheet_id', sheetId);
      return true;
    }
    return false;
  },

  getStoredAuth: () => {
    const token = localStorage.getItem('access_token');
    const sheetId = localStorage.getItem('sheet_id');

    if (token && sheetId) {
      return {
        access_token: token,
        sheet_id: sheetId,
        isAuthenticated: true,
      };
    }
    return {
      access_token: '',
      sheet_id: '',
      isAuthenticated: false,
    };
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('sheet_id');
  },
};


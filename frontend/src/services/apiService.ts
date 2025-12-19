import axios from 'axios';
import { GratitudeEntry, HistoryResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const apiService = {
  submitGratitude: async (
    gratitude_1: string,
    gratitude_2: string,
    gratitude_3: string,
    accessToken: string,
    sheetId: string
  ) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/gratitude/submit`,
        {
          gratitude_1,
          gratitude_2,
          gratitude_3,
        },
        {
          params: {
            access_token: accessToken,
            sheet_id: sheetId,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || 'Failed to submit gratitude');
    }
  },

  getHistory: async (
    accessToken: string,
    sheetId: string,
    page: number = 1,
    pageSize: number = 10
  ): Promise<HistoryResponse> => {
    try {
      const response = await axios.get(`${API_URL}/api/gratitude/history`, {
        params: {
          access_token: accessToken,
          sheet_id: sheetId,
          page,
          page_size: pageSize,
        },
      });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch history');
    }
  },

  searchByDate: async (
    accessToken: string,
    sheetId: string,
    date: string
  ) => {
    try {
      const response = await axios.get(`${API_URL}/api/gratitude/search`, {
        params: {
          access_token: accessToken,
          sheet_id: sheetId,
          date,
        },
      });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || 'Failed to search');
    }
  },
};
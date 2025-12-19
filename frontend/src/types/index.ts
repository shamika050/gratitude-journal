export interface GratitudeEntry {
  date: string;
  gratitude_1: string;
  gratitude_2: string;
  gratitude_3: string;
}

export interface HistoryResponse {
  entries: GratitudeEntry[];
  total: number;
  page: number;
  page_size: number;
}

export interface AuthToken {
  access_token: string;
  sheet_id: string;
}

export interface User {
  access_token: string;
  sheet_id: string;
  isAuthenticated: boolean;
}
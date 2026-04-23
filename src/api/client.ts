import axios from 'axios';
import Constants from 'expo-constants';

const extra = (Constants.expoConfig?.extra ?? {}) as {
  apiBaseUrl?: string;
  wordbookApiKey?: string;
};

const baseURL = extra.apiBaseUrl ?? 'https://api.youngmi.works/wordbook';
const apiKey = extra.wordbookApiKey ?? '';

export const apiClient = axios.create({
  baseURL,
  timeout: 30_000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  if (apiKey) {
    config.headers.set('X-API-Key', apiKey);
  }
  return config;
});

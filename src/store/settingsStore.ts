import { create } from 'zustand';

interface SettingsState {
  apiBaseUrl: string;
  hasApiKey: boolean;
  setApiBaseUrl: (url: string) => void;
  setHasApiKey: (has: boolean) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  apiBaseUrl: 'https://api.youngmi.works/wordbook',
  hasApiKey: false,
  setApiBaseUrl: (url) => set({ apiBaseUrl: url }),
  setHasApiKey: (has) => set({ hasApiKey: has }),
}));

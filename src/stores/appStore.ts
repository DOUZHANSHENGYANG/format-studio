import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  currentFormat: string;
  language: 'zh' | 'en';
  darkMode: boolean;
  storagePath: string;
  inputText: string;
  formattedText: string;
  settingsOpen: boolean;

  setCurrentFormat: (format: string) => void;
  setLanguage: (lang: 'zh' | 'en') => void;
  toggleDarkMode: () => void;
  setStoragePath: (path: string) => void;
  setInputText: (text: string) => void;
  setFormattedText: (text: string) => void;
  toggleSettings: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentFormat: 'json',
      language: 'zh',
      darkMode: false,
      storagePath: '',
      inputText: '',
      formattedText: '',
      settingsOpen: false,

      setCurrentFormat: (format) => set({ currentFormat: format }),
      setLanguage: (lang) => set({ language: lang }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      setStoragePath: (path) => set({ storagePath: path }),
      setInputText: (text) => set({ inputText: text }),
      setFormattedText: (text) => set({ formattedText: text }),
      toggleSettings: () => set((state) => ({ settingsOpen: !state.settingsOpen })),
    }),
    {
      name: 'format-studio-settings',
      partialize: (state) => ({
        currentFormat: state.currentFormat,
        language: state.language,
        darkMode: state.darkMode,
        storagePath: state.storagePath,
      }),
    }
  )
);

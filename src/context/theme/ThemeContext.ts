import { createContext } from 'react';

export type Theme = 'light' | 'dark' | 'red';

export type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

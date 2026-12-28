import { useEffect, useState, type ReactNode } from 'react';
import { ThemeContext, type Theme } from './ThemeContext';

type ThemeProviderProps = {
  children: ReactNode;
};

const getInitialTheme = (): Theme => {
  const savedTheme = localStorage.getItem('curTheme');

  if (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'red') {
    return savedTheme;
  }

  return 'light';
};

export const ThemeProvider = (props: ThemeProviderProps) => {
  const { children } = props;

  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const toggleTheme = () => {
    setTheme((current) => {
      switch (current) {
        case 'light':
          return 'red';
        case 'red':
          return 'dark';
        case 'dark':
          return 'light';
      }
    });
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('curTheme', theme);
  }, [theme]);

  const value = {
    theme,
    toggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

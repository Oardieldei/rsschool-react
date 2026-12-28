import { useContext } from 'react';
import { ThemeContext } from '../context/theme/ThemeContext';

export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('No theme!');
  }

  localStorage.setItem('curTheme', JSON.stringify(context.theme));

  return context;
};

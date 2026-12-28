import { useTheme } from '../../../../../hooks/useTheme';
import { Button } from '../../../../Button/Button';

export const Theme = () => {
  const themeContext = useTheme();

  return (
    <Button className="theme__button" onClick={() => themeContext.toggleTheme()}>
      Theme
    </Button>
  );
};

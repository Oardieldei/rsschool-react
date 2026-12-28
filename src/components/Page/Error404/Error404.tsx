import { useNavigate } from 'react-router-dom';
import { Button } from '../../Button/Button';

export const Error404 = () => {
  const navigate = useNavigate();

  return (
    <div className="error__page">
      <p className="error__page__title">404</p>
      <p className="error__page__description">
        There is no page with this URL. Please, go to the main page.
      </p>
      <Button
        className="error__page__go-home_btn"
        onClick={() => {
          navigate('/');
        }}
      >
        Go Home
      </Button>
    </div>
  );
};

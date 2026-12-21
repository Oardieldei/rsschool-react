import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';

import './Error404Page.css';

const Error404Page = () => {
  const navigate = useNavigate();

  return (
    <div className="page_404">
      <p className="page_404__title">404</p>
      <p className="page_404__message">
        Oops! It seems this page doesn’t exist. Perhaps it will appear later? In the meantime, you
        might want to head back and take a look at the pages that are currently up and running.
      </p>
      <Button
        onClick={() => {
          navigate(-1);
        }}
        className={`page_404__back-btn`}
      >
        Go Back
      </Button>
      <p className="page_404__message">or</p>
      <Button
        onClick={() => {
          navigate('/characters?page=1');
        }}
        className={`page_404__catalog-btn`}
      >
        Go to Catalog
      </Button>
    </div>
  );
};

export default Error404Page;

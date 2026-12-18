import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <ul>
      <Link to="/">Home</Link>
      <Link to="/characters">Catalog</Link>
      <Link to="/about">About</Link>
    </ul>
  );
};

export default Navigation;

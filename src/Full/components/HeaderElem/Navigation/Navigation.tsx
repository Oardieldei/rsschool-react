import { Link } from 'react-router-dom';

import './Navigation.css';

const Navigation = () => {
  return (
    <nav className="nav">
      <Link to="/" className="nav__link">
        Home
      </Link>
      <Link to="/characters" className="nav__link">
        Catalog
      </Link>
      <Link to="/about" className="nav__link">
        About
      </Link>
    </nav>
  );
};

export default Navigation;

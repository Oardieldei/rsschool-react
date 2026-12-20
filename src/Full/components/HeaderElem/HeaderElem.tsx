import Navigation from './Navigation/Navigation';

import logo from '../../../images/logo.jpg';
import './HeaderElem.css';

const HeaderElem = () => {
  return (
    <header className="header">
      <div className="logo__wrapper">
        <img src={logo} alt="logo" className="logo__image" />
        <h1>character catalog</h1>
      </div>
      <Navigation />
    </header>
  );
};

export default HeaderElem;

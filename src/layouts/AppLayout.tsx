import { Outlet } from 'react-router-dom';
import { TopElement } from '../components/Page/TopElement/TopElement';

export const AppLayout = () => {
  return (
    <div className="full__wrapper">
      <TopElement />
      <Outlet />
    </div>
  );
};

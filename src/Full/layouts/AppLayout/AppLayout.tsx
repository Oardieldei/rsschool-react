import { Outlet } from 'react-router-dom';
import HeaderElem from '../../components/HeaderElem/HeaderElem';
import SearchElem from '../../components/SearchElem/SearchElem';
import FiltersElem from '../../components/FiltersElem/FiltersElem';

interface AppLayoutProps {
  onSearch: (value: string) => void;
  initialSearchValue: string;
}

const AppLayout = (props: AppLayoutProps) => {
  const { onSearch, initialSearchValue } = props;

  return (
    <>
      <HeaderElem />
      <SearchElem onSearch={onSearch} initialValue={initialSearchValue} />
      <FiltersElem />
      <Outlet />
    </>
  );
};

export default AppLayout;

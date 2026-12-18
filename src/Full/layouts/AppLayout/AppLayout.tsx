import { Outlet } from 'react-router-dom';
import HeaderElem from '../../components/HeaderElem/HeaderElem';
import SearchElem from '../../components/SearchElem/SearchElem';
import FiltersElem from '../../components/FiltersElem/FiltersElem';

interface AppLayoutProps {
  onSearch: (value: string) => void;
  updateSearchInput: () => string;
}

const AppLayout = (props: AppLayoutProps) => {
  const { onSearch, updateSearchInput } = props;

  return (
    <>
      <HeaderElem />
      <SearchElem onSearch={onSearch} updateSearchInput={updateSearchInput} />
      <FiltersElem />
      <Outlet />
    </>
  );
};

export default AppLayout;

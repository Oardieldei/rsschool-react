import { Button } from '../../../../Button/Button';

type FilterItemProps = {
  value: string;
  changeFilter: (value: string) => () => void;
};

export const FilterItem = (props: FilterItemProps) => {
  const { value, changeFilter } = props;

  return (
    <Button className="catalog__filter" onClick={changeFilter(value)}>
      {value}
    </Button>
  );
};

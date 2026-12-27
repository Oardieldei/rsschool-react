import { useSearchParams } from 'react-router-dom';
import { Button } from '../../../Button/Button';

type PaginationProps = {
  pages: number;
  changePage: (newPage: number) => void;
};

export const Pagination = (props: PaginationProps) => {
  const { pages, changePage } = props;

  const [searchParams] = useSearchParams();

  return (
    <div className="catalog__pagination">
      {Array.from({ length: pages }, (_, index) => (
        <Button
          key={`page${index}`}
          onClick={() => {
            changePage(index + 1);
          }}
          disabled={Number(searchParams.get('page')) === index + 1}
          className="catalog__pagination_btn"
        >
          {index + 1}
        </Button>
      ))}
    </div>
  );
};

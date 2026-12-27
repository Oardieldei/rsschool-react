import { addItem } from '../../../../../store/cart/cartSlice';
import { useAppDispatch } from '../../../../../store/hooks';
import type { Product } from '../../../../../store/products/productsSlice';
import { Button } from '../../../../Button/Button';

type ProductItemProps = {
  product: Product;
};

export const ProductItem = (props: ProductItemProps) => {
  const { product } = props;

  const dispatch = useAppDispatch();

  return (
    <div className="catalog__item">
      <div className="catalog__item_title-info">
        <span className="catalog__item_title-info__title">{product.title}</span>
        <span className="catalog__item_title-info__price">{`$${product.price}`}</span>
      </div>
      <div className="catalog__item_image__wrapper">
        <img src={product.image} alt={`Product ${product.title}`} className="catalog__item_image" />
      </div>
      <p className="catalog__item_catgory">{product.category}</p>
      <p className="catalog__item_description">{product.description}</p>
      <Button
        className="catalog__item_button"
        onClick={() => {
          dispatch(addItem(product.id));
        }}
      >
        Buy now
      </Button>
    </div>
  );
};

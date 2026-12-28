import type { Product } from '../../../../store/products/productsSlice';
import { ProductItem } from './ProductItem/ProductItem';

type ProductListProps = {
  products: Product[];
};

export const ProductList = (props: ProductListProps) => {
  const { products } = props;

  return (
    <div className="catalog__items">
      {products.map((item) => (
        <ProductItem product={item} key={`product${item.id}`} />
      ))}
    </div>
  );
};

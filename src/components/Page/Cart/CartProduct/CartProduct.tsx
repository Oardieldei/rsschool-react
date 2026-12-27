import {
  decrementItemCount,
  incrementItemCount,
  removeItem,
} from '../../../../store/cart/cartSlice';
import { useAppDispatch } from '../../../../store/hooks';
import type { Product } from '../../../../store/products/productsSlice';
import { Button } from '../../../Button/Button';

type CartItemProps = {
  productInfo: Product;
  quantity: number;
};

export const CartProduct = (props: CartItemProps) => {
  const { productInfo, quantity } = props;

  const dispatch = useAppDispatch();

  return (
    <div className="cart_item__wrapper">
      <div className="cart_item__image__wrapper">
        <img
          src={productInfo.image}
          alt={`Product ${productInfo.title}`}
          className="cart_item__image"
        />
      </div>
      <div className="cart_item__content">
        <div className="cart__item__content__top">
          <span className="cart__item__content__top_title">{productInfo.title}</span>
          <span className="cart__item__content__top_price">{`$${(productInfo.price * quantity).toFixed(2)}`}</span>
        </div>
        <div className="cart_item__content__description">{productInfo.description}</div>
        <div className="cart_item__content__buttons">
          <Button
            className="cart_item__content__buttons__decrease"
            onClick={() => {
              dispatch(decrementItemCount(productInfo.id));
            }}
          >
            -
          </Button>
          <span className="cart_item__content__buttons__quantity">{quantity}</span>
          <Button
            className="cart_item__content__buttons__increase"
            onClick={() => {
              dispatch(incrementItemCount(productInfo.id));
            }}
          >
            +
          </Button>
          <Button
            className="cart_item__content__buttons__remove"
            onClick={() => {
              dispatch(removeItem(productInfo.id));
            }}
          >
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
};

import { useNavigate } from 'react-router-dom';
import { Button } from '../../Button/Button';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { CartProduct } from './CartProduct/CartProduct';
import { clearCart } from '../../../store/cart/cartSlice';
import { selectCartProducts, selectTotalPrice } from '../../../store/selectors';

export const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const cartProducts = useAppSelector(selectCartProducts);
  const totalPrice = useAppSelector(selectTotalPrice);

  return (
    <div className="cart__wrapper">
      <div className="cart__top__wrapper">
        <Button
          onClick={() => {
            navigate('/');
          }}
        >
          ← Back to Catalog
        </Button>
        <p className="cart__top__title">Your Cart</p>
      </div>
      <div className="cart__items">
        {cartProducts.map((cartItem) => (
          <CartProduct
            key={`CartItem${cartItem.productInfo.id}`}
            productInfo={cartItem.productInfo}
            quantity={cartItem.quantity}
          />
        ))}
      </div>
      <div className="cart__total">
        Total: <span className="cart__total_sum">{`$${totalPrice}`}</span>
      </div>
      <div className="cart__clear__wrapper">
        <Button
          className="cart__clear"
          onClick={() => {
            dispatch(clearCart());
          }}
        >
          Remove all
        </Button>
      </div>
    </div>
  );
};

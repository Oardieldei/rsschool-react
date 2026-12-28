import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../../../../store/hooks';
import { Button } from '../../../../Button/Button';
import { selectTotalItems, selectTotalPrice } from '../../../../../store/selectors';

export const CartSummary = () => {
  const navigate = useNavigate();

  const totalItems = useAppSelector(selectTotalItems);

  const totalPrice = useAppSelector(selectTotalPrice);

  return (
    <div className="cart-sum__wrapper">
      <p className="cart-sum_total">
        Total items: <span className="cart-sum_total_items">{totalItems}</span> (
        <span className="cart-sum_total_price">${totalPrice}</span>)
      </p>
      <Button
        className="cart-sum__open-cart"
        onClick={() => {
          navigate('/cart');
        }}
      >
        Cart
      </Button>
    </div>
  );
};

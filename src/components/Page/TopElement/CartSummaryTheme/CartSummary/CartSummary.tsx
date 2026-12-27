import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../../../../store/hooks';
import { Button } from '../../../../Button/Button';

export const CartSummary = () => {
  const { items: cart } = useAppSelector((state) => state.cart);
  const { items: products } = useAppSelector((state) => state.products);
  const navigate = useNavigate();

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const totalPrice = cart
    .reduce((acc, cartItem) => {
      const product = products.find((item) => item.id === cartItem.id);

      return acc + (product ? product.price * cartItem.quantity : 0);
    }, 0)
    .toFixed(2);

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

import { useNavigate } from 'react-router-dom';
import { Button } from '../../Button/Button';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { CartProduct } from './CartProduct/CartProduct';
import type { Product } from '../../../store/products/productsSlice';
import { clearCart } from '../../../store/cart/cartSlice';

export const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { items: cart } = useAppSelector((state) => state.cart);
  const { items: products } = useAppSelector((state) => state.products);

  const cartProducts = cart
    .map((cartItem) => ({
      productInfo: products.find((product) => product.id === cartItem.id),
      quantity: cartItem.quantity,
    }))
    .filter(
      (item): item is { productInfo: Product; quantity: number } => item.productInfo !== undefined,
    );

  const totalPrice = cart
    .reduce((acc, cartItem) => {
      const product = products.find((item) => item.id === cartItem.id);

      return acc + (product ? product.price * cartItem.quantity : 0);
    }, 0)
    .toFixed(2);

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
